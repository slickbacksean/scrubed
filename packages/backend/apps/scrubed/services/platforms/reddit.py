"""Reddit API client - uses PRAW or requests."""

import requests
from django.conf import settings

from .base import PlatformClient


class RedditClient(PlatformClient):
    """Fetch and delete Reddit posts/comments."""

    def fetch_posts(self, access_token: str, handle: str) -> list[dict]:
        """Fetch user's Reddit submissions. Uses OAuth2 access token."""
        if access_token.startswith("stub_"):
            return []

        client_id = getattr(settings, "SCRUBED_REDDIT_CLIENT_ID", None)
        client_secret = getattr(settings, "SCRUBED_REDDIT_CLIENT_SECRET", None)
        if not client_id or not client_secret:
            return []

        try:
            # Reddit API: GET /api/v1/me/submitted
            headers = {
                "Authorization": f"Bearer {access_token}",
                "User-Agent": "Scrubed/1.0",
            }
            resp = requests.get(
                "https://oauth.reddit.com/user/me/submitted",
                headers=headers,
                params={"limit": 100},
                timeout=10,
            )
            if resp.status_code != 200:
                return []

            data = resp.json()
            children = data.get("data", {}).get("children", [])
            result = []
            for child in children:
                post = child.get("data", {})
                result.append(
                    {
                        "platform_post_id": post.get("name", ""),
                        "text": post.get("selftext", "") or post.get("title", ""),
                        "engagement_count": post.get("score", 0) + post.get("num_comments", 0),
                        "posted_at": post.get("created_utc"),
                    }
                )
            return result
        except Exception:
            return []

    def delete_post(self, access_token: str, platform_post_id: str) -> bool:
        """Delete a Reddit post/comment via API."""
        if access_token.startswith("stub_"):
            return True

        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "User-Agent": "Scrubed/1.0",
                "Content-Type": "application/x-www-form-urlencoded",
            }
            resp = requests.post(
                "https://oauth.reddit.com/api/del",
                headers=headers,
                data={"id": platform_post_id},
                timeout=10,
            )
            return resp.status_code == 200
        except Exception:
            return False
