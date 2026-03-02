"""
Scraper service - fetches user posts via official platform APIs.
Uses official APIs only (not web scraping) for legal compliance and scalability.
"""

from datetime import datetime

from django.utils import timezone

from .. import models
from .analyzer import ContentAnalyzer
from .platforms import PLATFORM_CLIENTS


def _parse_posted_at(value) -> datetime | None:
    """Parse posted_at from API response (ISO string or timestamp)."""
    if value is None:
        return None
    if hasattr(value, "year"):  # already datetime
        return value
    if isinstance(value, (int, float)):
        return datetime.fromtimestamp(value, tz=timezone.utc)
    if isinstance(value, str):
        try:
            return datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
    return None


class ScraperService:
    """Fetches and stores user content from social platforms."""

    @staticmethod
    def fetch_posts(account: models.Account, scan: models.Scan) -> list[dict]:
        """
        Fetch posts from the platform API for the given account.
        Dispatches to platform-specific client (Twitter, Reddit, LinkedIn).
        """
        client_cls = PLATFORM_CLIENTS.get(account.platform.lower())
        if not client_cls:
            return []

        client = client_cls()
        raw_posts = client.fetch_posts(account.access_token or "", account.handle or "")

        result = []
        for p in raw_posts:
            posted_at = _parse_posted_at(p.get("posted_at"))
            result.append(
                {
                    "platform_post_id": str(p.get("platform_post_id", "")),
                    "text": str(p.get("text", "")),
                    "engagement_count": int(p.get("engagement_count", 0) or 0),
                    "posted_at": posted_at,
                }
            )
        return result

    @staticmethod
    def run_scan(scan: models.Scan) -> None:
        """Execute a scan: fetch posts, analyze, store."""
        scan.status = models.ScanStatus.RUNNING
        scan.save(update_fields=["status"])

        try:
            posts_data = ScraperService.fetch_posts(scan.account, scan)
            for post_data in posts_data:
                risk_score, flagged = ContentAnalyzer.score_post(
                    post_data.get("text", ""),
                    post_data.get("engagement_count", 0),
                )
                models.Post.objects.update_or_create(
                    account=scan.account,
                    platform_post_id=post_data["platform_post_id"],
                    defaults={
                        "scan": scan,
                        "text": post_data.get("text", ""),
                        "engagement_count": post_data.get("engagement_count", 0),
                        "posted_at": post_data.get("posted_at"),
                        "risk_score": risk_score,
                        "flagged": flagged,
                    },
                )
            scan.status = models.ScanStatus.COMPLETED
        except Exception:
            scan.status = models.ScanStatus.FAILED
            raise
        finally:
            scan.completed_at = timezone.now()
            scan.save(update_fields=["status", "completed_at"])
