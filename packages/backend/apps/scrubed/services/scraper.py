"""
Scraper service - fetches user posts via official platform APIs.
Uses official APIs only (not web scraping) for legal compliance and scalability.
"""

from django.utils import timezone

from .. import models
from .analyzer import ContentAnalyzer


class ScraperService:
    """Fetches and stores user content from social platforms."""

    @staticmethod
    def fetch_posts(account: models.Account, scan: models.Scan) -> list[dict]:
        """
        Fetch posts from the platform API for the given account.
        Stub implementation - each platform will have its own API client.
        """
        # Stub: return empty list until platform APIs are integrated
        # Twitter: use tweepy or requests to Twitter API v2
        # Reddit: use PRAW
        # LinkedIn: use linkedin-api or official SDK
        # Instagram: use Instagram Graph API
        # TikTok: use TikTok API
        return []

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
