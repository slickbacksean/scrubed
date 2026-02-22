"""
Deletion service - queues and executes post deletions with rate limiting.
"""

from django.utils import timezone

from .. import models


class DeletionService:
    """Queue and process post deletions with audit trail."""

    @staticmethod
    def queue_deletions(post_ids: list[str], user) -> list[models.Deletion]:
        """Queue posts for deletion. Does not execute immediately."""
        from ..models import Post

        deletions = []
        for post_id in post_ids:
            post = Post.objects.filter(
                id=post_id,
                account__user=user,
                deleted_at__isnull=True,
            ).first()
            if post:
                deletion = models.Deletion.objects.create(
                    post=post,
                    status=models.DeletionStatus.QUEUED,
                )
                deletions.append(deletion)
        return deletions

    @staticmethod
    def process_deletion(deletion: models.Deletion) -> bool:
        """
        Execute a single deletion via platform API.
        Stub - actual implementation calls Twitter/Reddit/etc delete API.
        """
        deletion.status = models.DeletionStatus.PROCESSING
        deletion.attempted_at = timezone.now()
        deletion.save(update_fields=["status", "attempted_at"])

        try:
            # Stub: platform-specific delete call would go here
            # e.g. twitter_api.destroy_status(deletion.post.platform_post_id)
            deletion.post.deleted_at = timezone.now()
            deletion.post.save(update_fields=["deleted_at"])
            deletion.status = models.DeletionStatus.SUCCEEDED
            deletion.succeeded_at = timezone.now()
            deletion.save(update_fields=["status", "succeeded_at"])
            return True
        except Exception as e:
            deletion.status = models.DeletionStatus.FAILED
            deletion.error_msg = str(e)
            deletion.save(update_fields=["status", "error_msg"])
            return False
