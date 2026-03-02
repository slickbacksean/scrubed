"""Base class for platform API clients."""

from abc import ABC, abstractmethod


class PlatformClient(ABC):
    """Abstract base for platform-specific API clients."""

    @abstractmethod
    def fetch_posts(self, access_token: str, handle: str) -> list[dict]:
        """Fetch posts from the platform. Returns list of dicts with platform_post_id, text, engagement_count, posted_at."""
        pass

    @abstractmethod
    def delete_post(self, access_token: str, platform_post_id: str) -> bool:
        """Delete a post by platform_post_id. Returns True on success."""
        pass
