"""LinkedIn API client."""

from django.conf import settings

from .base import PlatformClient


class LinkedInClient(PlatformClient):
    """Fetch and delete LinkedIn posts. Requires LinkedIn API credentials."""

    def fetch_posts(self, access_token: str, handle: str) -> list[dict]:
        """Fetch user's LinkedIn posts. Uses OAuth2 access token."""
        if access_token.startswith("stub_"):
            return []

        # LinkedIn API for posts requires specific permissions (w_member_social, rw_organization_social)
        # Endpoint: https://api.linkedin.com/v2/ugcPosts
        # Implementation requires LinkedIn API v2 setup - return empty until configured
        _ = handle  # unused for now
        _ = settings  # for future config
        return []

    def delete_post(self, access_token: str, platform_post_id: str) -> bool:
        """Delete a LinkedIn post via API."""
        if access_token.startswith("stub_"):
            return True

        # LinkedIn DELETE /v2/ugcPosts/{id}
        # Implementation requires LinkedIn API setup
        _ = platform_post_id
        return False
