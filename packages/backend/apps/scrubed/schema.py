import graphene
from common.acl.policies import IsAuthenticatedFullAccess
from common.graphql.acl import permission_classes
from graphene import relay
from graphene_django import DjangoObjectType

from . import models
from .services import deletion, usage


class AccountType(DjangoObjectType):
    class Meta:
        model = models.Account
        interfaces = (relay.Node,)
        fields = ("id", "platform", "handle", "connected_at")


class ScanType(DjangoObjectType):
    class Meta:
        model = models.Scan
        interfaces = (relay.Node,)
        fields = ("id", "account", "status", "created_at", "completed_at", "posts")


class PostType(DjangoObjectType):
    class Meta:
        model = models.Post
        interfaces = (relay.Node,)
        fields = (
            "id",
            "account",
            "platform_post_id",
            "text",
            "engagement_count",
            "posted_at",
            "risk_score",
            "flagged",
            "deleted_at",
        )


class DeletionType(DjangoObjectType):
    class Meta:
        model = models.Deletion
        interfaces = (relay.Node,)
        fields = ("id", "post", "status", "attempted_at", "succeeded_at", "error_msg")


class UsageType(graphene.ObjectType):
    posts_scanned = graphene.Int()
    posts_deleted = graphene.Int()
    risk_avg = graphene.Float()


class StartScanMutation(graphene.Mutation):
    class Arguments:
        account_id = graphene.ID(required=True)

    scan = graphene.Field(ScanType)

    @classmethod
    def mutate(cls, root, info, account_id):
        from .services import scraper

        user = info.context.user
        account = models.Account.objects.get(id=account_id, user=user)
        scan = models.Scan.objects.create(user=user, account=account)
        scraper.ScraperService.run_scan(scan)
        return StartScanMutation(scan=scan)


class ConnectAccountMutation(graphene.Mutation):
    """Connect a social platform account. Exchanges OAuth code for tokens."""

    class Arguments:
        platform = graphene.String(required=True)
        oauth_code = graphene.String(required=True)
        redirect_uri = graphene.String(required=False)

    account = graphene.Field(AccountType)

    @classmethod
    def mutate(cls, root, info, platform, oauth_code, redirect_uri=None):
        from django.conf import settings

        from .services.oauth_exchange import exchange_oauth_code

        user = info.context.user
        if not redirect_uri:
            redirect_uri = getattr(
                settings,
                "SCRUBED_OAUTH_CALLBACK_URL",
                "http://localhost:3000/en/oauth/scrubed-callback",
            )

        result = exchange_oauth_code(platform, oauth_code, redirect_uri)
        if not result:
            raise ValueError(f"Failed to connect {platform} account")

        access_token, refresh_token, handle = result
        account = models.Account.objects.create(
            user=user,
            platform=platform,
            handle=handle,
            access_token=access_token[:500] if access_token else "",
            refresh_token=refresh_token[:500] if refresh_token else "",
        )
        return ConnectAccountMutation(account=account)


class QueueDeletionsMutation(graphene.Mutation):
    class Arguments:
        post_ids = graphene.List(graphene.ID, required=True)

    ok = graphene.Boolean()
    deletions = graphene.List(DeletionType)

    @classmethod
    def mutate(cls, root, info, post_ids):
        user = info.context.user
        deletions = deletion.DeletionService.queue_deletions(post_ids, user)
        return QueueDeletionsMutation(ok=True, deletions=deletions)


@permission_classes(IsAuthenticatedFullAccess)
class Query(graphene.ObjectType):
    scrubed_accounts = graphene.List(AccountType)
    scrubed_scan = graphene.Field(ScanType, scan_id=graphene.ID(required=True))
    scrubed_deletions = graphene.List(DeletionType)
    scrubed_usage = graphene.Field(UsageType)

    @staticmethod
    def resolve_scrubed_accounts(root, info):
        return models.Account.objects.filter(user=info.context.user)

    @staticmethod
    def resolve_scrubed_scan(root, info, scan_id):
        return models.Scan.objects.filter(
            id=scan_id,
            user=info.context.user,
        ).first()

    @staticmethod
    def resolve_scrubed_deletions(root, info):
        return models.Deletion.objects.filter(
            post__account__user=info.context.user,
        ).select_related("post")[:100]

    @staticmethod
    def resolve_scrubed_usage(root, info):
        stats = usage.UsageService.get_monthly_stats(info.context.user)
        return UsageType(
            posts_scanned=stats["posts_scanned"],
            posts_deleted=stats["posts_deleted"],
            risk_avg=stats["risk_avg"],
        )


@permission_classes(IsAuthenticatedFullAccess)
class Mutation(graphene.ObjectType):
    connect_scrubed_account = ConnectAccountMutation.Field()
    start_scrubed_scan = StartScanMutation.Field()
    queue_scrubed_deletions = QueueDeletionsMutation.Field()
