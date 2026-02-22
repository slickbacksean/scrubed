"""
Celery tasks for Scrubed - scan execution and deletion queue processing.
"""

from celery import shared_task

from . import models
from .services import deletion, scraper


@shared_task
def run_scan_task(scan_id: str) -> None:
    """Run a scan asynchronously."""
    scan = models.Scan.objects.get(id=scan_id)
    scraper.ScraperService.run_scan(scan)


@shared_task
def process_deletion_queue() -> None:
    """Process queued deletions with rate limiting."""
    queued = models.Deletion.objects.filter(
        status=models.DeletionStatus.QUEUED,
    ).select_related("post")[:50]
    for d in queued:
        deletion.DeletionService.process_deletion(d)
