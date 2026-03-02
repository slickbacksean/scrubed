"""Twitter/X API client - uses Twitter API v2."""

from datetime import datetime, timezone

import requests

from .base import PlatformClient


class TwitterClient(PlatformClient):
    """Fetch and delete tweets via Twitter API v2."""

    def fetch_posts(self, access_token: str, handle: str) -> list[dict]:
        """Fetch user's tweets. Requires valid OAuth 2.0 user access token."""
        if access_token.startswith("stub_"):
            # Development stub - return sample data
            return [
                {
                    "platform_post_id": "stub_tweet_1",
                    "text": "Sample tweet for testing. [stub]",
                    "engagement_count": 5,
                    "posted_at": datetime.now(timezone.utc),
                },
            ]

        try:
            base_url = "https://api.twitter.com/2"
            headers = {"Authorization": f"Bearer {access_token}"}

            me_resp = requests.get(f"{base_url}/users/me", headers=headers, timeout=10)
            if me_resp.status_code != 200:
                return []

            me_data = me_resp.json()
            user_id = me_data.get("data", {}).get("id")
            if not user_id:
                return []

            tweets_resp = requests.get(
                f"{base_url}/users/{user_id}/tweets",
                headers=headers,
                params={
                    "max_results": 100,
                    "tweet.fields": "created_at,public_metrics",
                    "exclude": "retweets,replies",
                },
                timeout=10,
            )
            if tweets_resp.status_code != 200:
                return []

            tweets_data = tweets_resp.json()
            tweets = tweets_data.get("data", [])
            result = []
            for t in tweets:
                metrics = t.get("public_metrics", {}) or {}
                engagement = (
                    metrics.get("like_count", 0)
                    + metrics.get("retweet_count", 0)
                    + metrics.get("reply_count", 0)
                )
                result.append(
                    {
                        "platform_post_id": t["id"],
                        "text": t.get("text", ""),
                        "engagement_count": engagement,
                        "posted_at": t.get("created_at"),
                    }
                )
            return result
        except Exception:
            return []

    def delete_post(self, access_token: str, platform_post_id: str) -> bool:
        """Delete a tweet via Twitter API v2."""
        if access_token.startswith("stub_"):
            return True

        try:
            base_url = "https://api.twitter.com/2"
            resp = requests.delete(
                f"{base_url}/tweets/{platform_post_id}",
                headers={"Authorization": f"Bearer {access_token}"},
                timeout=10,
            )
            return resp.status_code in (200, 204)
        except Exception:
            return False
