"""
Desktop OAuth exchange - exchange authorization code for JWT when using scrubed://auth/callback.
Used when the desktop app opens the system browser for OAuth; the callback goes to scrubed://
and the desktop sends the code to this endpoint.
"""

from urllib.parse import urlencode

import requests
from django.conf import settings
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt import tokens as jwt_tokens
from social_django.utils import load_backend, load_strategy

DESKTOP_REDIRECT_URI = "scrubed://auth/callback"
ALLOWED_DESKTOP_BACKENDS = ["google-oauth2"]


class DesktopAuthExchangeView(APIView):
    """
    Exchange OAuth authorization code for JWT tokens.
    For use with desktop app OAuth flow where redirect_uri=scrubed://auth/callback.
    """

    permission_classes = (AllowAny,)

    def post(self, request):
        code = request.data.get("code")
        redirect_uri = request.data.get("redirect_uri", "").strip()
        backend_name = request.data.get("backend", "google-oauth2")

        if not code:
            return Response(
                {"error": "Missing code"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if redirect_uri != DESKTOP_REDIRECT_URI:
            return Response(
                {"error": "Invalid redirect_uri. Must be scrubed://auth/callback"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if backend_name not in ALLOWED_DESKTOP_BACKENDS:
            return Response(
                {"error": f"Unsupported backend. Allowed: {ALLOWED_DESKTOP_BACKENDS}"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            if backend_name == "google-oauth2":
                access_token = self._exchange_google_code(code, redirect_uri)
            else:
                return Response(
                    {"error": "Unsupported backend"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if not access_token:
                return Response(
                    {"error": "Failed to exchange code for tokens"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            strategy = load_strategy(request)
            backend = load_backend(strategy, backend_name, redirect_uri=redirect_uri)
            user = backend.do_auth(access_token=access_token)

            if not user:
                return Response(
                    {"error": "Authentication failed"},
                    status=status.HTTP_401_UNAUTHORIZED,
                )

            refresh = jwt_tokens.RefreshToken.for_user(user)
            response = Response(
                {
                    "access": str(refresh.access_token),
                    "refresh": str(refresh),
                },
                status=status.HTTP_200_OK,
            )
            return response

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST,
            )

    def _exchange_google_code(self, code: str, redirect_uri: str) -> str | None:
        """Exchange Google OAuth2 authorization code for access token."""
        client_id = getattr(
            settings,
            "SOCIAL_AUTH_GOOGLE_OAUTH2_KEY",
            "",
        )
        client_secret = getattr(
            settings,
            "SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET",
            "",
        )

        if not client_id or not client_secret:
            raise ValueError("Google OAuth2 is not configured")

        token_url = "https://oauth2.googleapis.com/token"
        data = {
            "code": code,
            "client_id": client_id,
            "client_secret": client_secret,
            "redirect_uri": redirect_uri,
            "grant_type": "authorization_code",
        }
        headers = {"Content-Type": "application/x-www-form-urlencoded"}

        resp = requests.post(token_url, data=data, headers=headers, timeout=10)
        resp.raise_for_status()
        token_data = resp.json()
        return token_data.get("access_token")


class DesktopAuthStartView(APIView):
    """
    Redirect to Google OAuth with redirect_uri=scrubed://auth/callback.
    Desktop app opens this URL in system browser to start the login flow.
    """

    permission_classes = (AllowAny,)

    def get(self, request):
        from django.conf import settings

        client_id = getattr(settings, "SOCIAL_AUTH_GOOGLE_OAUTH2_KEY", "")
        if not client_id:
            return Response(
                {"error": "Google OAuth2 is not configured"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        params = {
            "client_id": client_id,
            "redirect_uri": DESKTOP_REDIRECT_URI,
            "response_type": "code",
            "scope": "openid email profile",
        }
        auth_url = f"https://accounts.google.com/o/oauth2/v2/auth?{urlencode(params)}"
        from django.shortcuts import redirect as django_redirect

        return django_redirect(auth_url)
