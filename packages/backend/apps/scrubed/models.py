from django.conf import settings
from django.db import models

import hashid_field


class Platform(models.TextChoices):
    TWITTER = "twitter", "Twitter"
    REDDIT = "reddit", "Reddit"
    LINKEDIN = "linkedin", "LinkedIn"
    TIKTOK = "tiktok", "TikTok"
    INSTAGRAM = "instagram", "Instagram"


class ScanStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    RUNNING = "running", "Running"
    COMPLETED = "completed", "Completed"
    FAILED = "failed", "Failed"


class DeletionStatus(models.TextChoices):
    QUEUED = "queued", "Queued"
    PROCESSING = "processing", "Processing"
    SUCCEEDED = "succeeded", "Succeeded"
    FAILED = "failed", "Failed"


class Account(models.Model):
    id = hashid_field.HashidAutoField(primary_key=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="scrubed_accounts",
    )
    platform = models.CharField(max_length=32, choices=Platform.choices)
    handle = models.CharField(max_length=255)
    access_token = models.TextField(blank=True)
    refresh_token = models.TextField(blank=True)
    connected_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = [("user", "platform", "handle")]
        ordering = ["-connected_at"]

    def __str__(self):
        return f"{self.handle}@{self.platform}"


class Scan(models.Model):
    id = hashid_field.HashidAutoField(primary_key=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="scrubed_scans",
    )
    account = models.ForeignKey(
        Account,
        on_delete=models.CASCADE,
        related_name="scans",
    )
    status = models.CharField(
        max_length=32,
        choices=ScanStatus.choices,
        default=ScanStatus.PENDING,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Scan {self.id} ({self.status})"


class Post(models.Model):
    id = hashid_field.HashidAutoField(primary_key=True)
    account = models.ForeignKey(
        Account,
        on_delete=models.CASCADE,
        related_name="posts",
    )
    scan = models.ForeignKey(
        Scan,
        on_delete=models.CASCADE,
        related_name="posts",
        null=True,
        blank=True,
    )
    platform_post_id = models.CharField(max_length=255, db_index=True)
    text = models.TextField(blank=True)
    engagement_count = models.IntegerField(default=0)
    posted_at = models.DateTimeField(null=True, blank=True)
    risk_score = models.IntegerField(default=0)
    flagged = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = [("account", "platform_post_id")]
        ordering = ["-posted_at"]

    def __str__(self):
        return f"Post {self.platform_post_id}"


class Deletion(models.Model):
    id = hashid_field.HashidAutoField(primary_key=True)
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name="deletions",
    )
    status = models.CharField(
        max_length=32,
        choices=DeletionStatus.choices,
        default=DeletionStatus.QUEUED,
    )
    attempted_at = models.DateTimeField(null=True, blank=True)
    succeeded_at = models.DateTimeField(null=True, blank=True)
    error_msg = models.TextField(blank=True)

    class Meta:
        ordering = ["-id"]

    def __str__(self):
        return f"Deletion {self.id} ({self.status})"


class Analytics(models.Model):
    id = hashid_field.HashidAutoField(primary_key=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="scrubed_analytics",
    )
    month = models.DateField()
    posts_scanned = models.IntegerField(default=0)
    posts_deleted = models.IntegerField(default=0)
    risk_avg = models.FloatField(default=0.0)

    class Meta:
        unique_together = [("user", "month")]
        ordering = ["-month"]

    def __str__(self):
        return f"Analytics {self.user_id} {self.month}"
