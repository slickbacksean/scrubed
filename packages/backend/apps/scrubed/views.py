"""
Scrubed OAuth views - platform connection flow.
Redirects to webapp with code for connectScrubedAccount mutation.
"""

from django.conf import settings
from django.shortcuts import redirect
from django.views import View
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods


# Webapp URL for OAuth callback - where to redirect after platform OAuth
# In production, this would be e.g. https://app.scrubed.com/settings
SCRUBED_OAUTH_CALLBACK_BASE = getattr(
    settings,
    "SCRUBED_OAUTH_CALLBACK_URL",
    "http://localhost:3000",
)


@method_decorator(csrf_exempt, name="dispatch")
@method_decorator(require_http_methods(["GET"]), name="dispatch")
class ScrubedConnectView(View):
    """
    Start OAuth flow for connecting a platform account.
    For now: redirects to callback with a stub code for development.
    When Twitter/Reddit/LinkedIn OAuth is configured, this will redirect to the provider.
    """

    def get(self, request, platform):
        callback_url = request.GET.get("callback_url") or f"{SCRUBED_OAUTH_CALLBACK_BASE}/settings"
        # Stub: redirect with a placeholder code. Real OAuth would redirect to provider first.
        # When platform OAuth is implemented, this view would:
        # 1. Redirect to Twitter/Reddit/LinkedIn OAuth with redirect_uri=our callback
        # 2. Our callback receives code from provider, redirects to webapp with code
        stub_code = f"stub_{platform}_{request.user.id}" if request.user.is_authenticated else ""
        if not stub_code:
            # User must be logged in - redirect to login then back
            from django.urls import reverse
            login_url = reverse("social:begin", args=["google-oauth2"])
            next_url = request.build_absolute_uri()
            return redirect(f"{login_url}?next={next_url}")

        sep = "&" if "?" in callback_url else "?"
        return redirect(f"{callback_url}{sep}scrubed_oauth=1&platform={platform}&code={stub_code}")
