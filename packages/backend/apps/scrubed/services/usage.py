"""
Usage tracking service - enforces tier limits.
"""

from datetime import date

from django.db.models import F

from .. import models


class UsageService:
    """Track and enforce usage limits per user tier."""

    @staticmethod
    def get_monthly_stats(user) -> dict:
        """Get current month stats for a user."""
        today = date.today()
        month_start = today.replace(day=1)
        analytics, _ = models.Analytics.objects.get_or_create(
            user=user,
            month=month_start,
            defaults={"posts_scanned": 0, "posts_deleted": 0, "risk_avg": 0.0},
        )
        return {
            "posts_scanned": analytics.posts_scanned,
            "posts_deleted": analytics.posts_deleted,
            "risk_avg": analytics.risk_avg,
        }

    @staticmethod
    def increment_scanned(user, count: int = 1) -> None:
        """Increment posts scanned for the current month."""
        today = date.today()
        month_start = today.replace(day=1)
        models.Analytics.objects.update_or_create(
            user=user,
            month=month_start,
            defaults={"posts_scanned": 0, "posts_deleted": 0, "risk_avg": 0.0},
        )
        models.Analytics.objects.filter(
            user=user,
            month=month_start,
        ).update(posts_scanned=F("posts_scanned") + count)

    @staticmethod
    def increment_deleted(user, count: int = 1) -> None:
        """Increment posts deleted for the current month."""
        today = date.today()
        month_start = today.replace(day=1)
        models.Analytics.objects.update_or_create(
            user=user,
            month=month_start,
            defaults={"posts_scanned": 0, "posts_deleted": 0, "risk_avg": 0.0},
        )
        models.Analytics.objects.filter(
            user=user,
            month=month_start,
        ).update(posts_deleted=F("posts_deleted") + count)
