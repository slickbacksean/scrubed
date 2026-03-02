"""Platform-specific API clients for fetching and deleting posts."""

from .base import PlatformClient
from .twitter import TwitterClient
from .reddit import RedditClient
from .linkedin import LinkedInClient

PLATFORM_CLIENTS: dict[str, type[PlatformClient]] = {
    "twitter": TwitterClient,
    "reddit": RedditClient,
    "linkedin": LinkedInClient,
}
