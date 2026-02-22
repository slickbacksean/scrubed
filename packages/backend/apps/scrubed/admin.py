from django.contrib import admin

from .models import Account, Analytics, Deletion, Post, Scan


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ("handle", "platform", "user", "connected_at")
    list_filter = ("platform",)
    search_fields = ("handle", "user__email")


@admin.register(Scan)
class ScanAdmin(admin.ModelAdmin):
    list_display = ("id", "account", "status", "created_at", "completed_at")
    list_filter = ("status",)


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("platform_post_id", "account", "risk_score", "flagged", "deleted_at")
    list_filter = ("flagged",)


@admin.register(Deletion)
class DeletionAdmin(admin.ModelAdmin):
    list_display = ("id", "post", "status", "attempted_at", "succeeded_at")
    list_filter = ("status",)


@admin.register(Analytics)
class AnalyticsAdmin(admin.ModelAdmin):
    list_display = ("user", "month", "posts_scanned", "posts_deleted", "risk_avg")
