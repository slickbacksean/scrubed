"""
Exchange OAuth authorization codes for access tokens per platform.
Used by ConnectAccountMutation when connecting Twitter, Reddit, LinkedIn.
"""

import requests
from django.conf import settings


def exchange_twitter_code(code: str, redirect_uri: str) -> tuple[str, str, str] | None:
    """Exchange Twitter OAuth2 code for access token. Returns (access_token, refresh_token, handle) or None."""
    client_id = getattr(settings, "SCRUBED_TWITTER_CLIENT_ID", None)
    client_secret = getattr(settings, "SCRUBED_TWITTER_CLIENT_SECRET", None)
    if not client_id or not client_secret:
        return None

    try:
        resp = requests.post(
            "https://api.twitter.com/2/oauth2/token",
            auth=(client_id, client_secret),
            data={
                "code": code,
                "grant_type": "authorization_code",
                "redirect_uri": redirect_uri,
            },
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            timeout=10,
        )
        if resp.status_code != 200:
            return None

        data = resp.json()
        access_token = data.get("access_token")
        if not access_token:
            return None

        # Fetch user handle
        me_resp = requests.get(
            "https://api.twitter.com/2/users/me",
            headers={"Authorization": f"Bearer {access_token}"},
            params={"user.fields": "username"},
            timeout=10,
        )
        handle = "unknown"
        if me_resp.status_code == 200:
            me_data = me_resp.json()
            handle = me_data.get("data", {}).get("username", "unknown")

        return (access_token, data.get("refresh_token", ""), handle)
    except Exception:
        return None


def exchange_reddit_code(code: str, redirect_uri: str) -> tuple[str, str, str] | None:
    """Exchange Reddit OAuth2 code for access token. Returns (access_token, refresh_token, handle) or None."""
    client_id = getattr(settings, "SCRUBED_REDDIT_CLIENT_ID", None)
    client_secret = getattr(settings, "SCRUBED_REDDIT_CLIENT_SECRET", None)
    if not client_id or not client_secret:
        return None

    try:
        resp = requests.post(
            "https://www.reddit.com/api/v1/access_token",
            auth=(client_id, client_secret),
            data={
                "grant_type": "authorization_code",
                "code": code,
                "redirect_uri": redirect_uri,
            },
            headers={"User-Agent": "Scrubed/1.0"},
            timeout=10,
        )
        if resp.status_code != 200:
            return None

        data = resp.json()
        access_token = data.get("access_token")
        if not access_token:
            return None

        # Fetch username
        me_resp = requests.get(
            "https://oauth.reddit.com/api/v1/me",
            headers={
                "Authorization": f"Bearer {access_token}",
                "User-Agent": "Scrubed/1.0",
            },
            timeout=10,
        )
        handle = "unknown"
        if me_resp.status_code == 200:
            handle = me_resp.json().get("name", "unknown")

        return (access_token, data.get("refresh_token", ""), handle)
    except Exception:
        return None


def exchange_linkedin_code(code: str, redirect_uri: str) -> tuple[str, str, str] | None:
    """Exchange LinkedIn OAuth2 code for access token. Returns (access_token, refresh_token, handle) or None."""
    client_id = getattr(settings, "SCRUBED_LINKEDIN_CLIENT_ID", None)
    client_secret = getattr(settings, "SCRUBED_LINKEDIN_CLIENT_SECRET", None)
    if not client_id or not client_secret:
        return None

    try:
        resp = requests.post(
            "https://www.linkedin.com/oauth/v2/accessToken",
            data={
                "grant_type": "authorization_code",
                "code": code,
                "redirect_uri": redirect_uri,
                "client_id": client_id,
                "client_secret": client_secret,
            },
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            timeout=10,
        )
        if resp.status_code != 200:
            return None

        data = resp.json()
        access_token = data.get("access_token")
        if not access_token:
            return None

        return (access_token, data.get("refresh_token", ""), "unknown")
    except Exception:
        return None


def exchange_oauth_code(platform: str, code: str, redirect_uri: str) -> tuple[str, str, str] | None:
    """
    Exchange OAuth code for tokens. Returns (access_token, refresh_token, handle) or None.
    For stub codes (stub_platform_userid), returns stub values for development.
    """
    if code.startswith("stub_"):
        parts = code.split("_")
        user_id = parts[-1] if len(parts) >= 3 else "0"
        return (code, "", f"user_{user_id}")

    platform_lower = platform.lower()
    if platform_lower == "twitter":
        return exchange_twitter_code(code, redirect_uri)
    if platform_lower == "reddit":
        return exchange_reddit_code(code, redirect_uri)
    if platform_lower == "linkedin":
        return exchange_linkedin_code(code, redirect_uri)
    return None
