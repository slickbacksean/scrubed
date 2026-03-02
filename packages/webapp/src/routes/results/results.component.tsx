import {
  useQueueScrubedDeletions,
  useScrubedScan,
} from '@sb/webapp-api-client';
import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { Paragraph } from '@sb/webapp-core/components/typography';
import { Button } from '@sb/webapp-core/components/ui/button';
import { Checkbox } from '@sb/webapp-core/components/forms/checkbox';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { Eye, Loader2, Trash2 } from 'lucide-react';
import * as React from 'react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';

import { RoutesConfig } from '../../app/config/routes';

export const Results = () => {
  const intl = useIntl();
  const generateTenantPath = useGenerateTenantPath();
  const { scanId } = useParams<{ scanId: string }>();
  const { data, loading, error } = useScrubedScan(scanId ?? null);
  const [queueDeletions, { loading: deleting }] = useQueueScrubedDeletions();

  const scan = data?.scrubedScan;
  const posts = scan?.posts ?? [];

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === posts.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(posts.map((p) => p.id)));
    }
  };

  const handleDeleteSelected = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;
    try {
      await queueDeletions({ variables: { postIds: ids } });
      setSelectedIds(new Set());
    } catch {
      // Error handled by mutation
    }
  };

  if (!scanId) {
    return (
      <PageLayout className="lg:max-w-4xl">
        <Helmet
          title={intl.formatMessage({
            defaultMessage: 'Scan results - Scrubed',
            id: 'Results / page title',
          })}
        />
        <PageHeadline
          header={<FormattedMessage defaultMessage="Scan results" id="Results / header" />}
          subheader={
            <FormattedMessage
              defaultMessage="Run a scan first to see results here."
              id: 'Results / no scan'
            />
          }
        />
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Eye className="h-16 w-16 text-muted-foreground" />
            <Paragraph className="text-muted-foreground">
              <FormattedMessage
                defaultMessage="Run a scan first to see results here."
                id="Results / no scan"
              />
            </Paragraph>
            <a
              href={generateTenantPath(RoutesConfig.scan)}
              className="text-primary underline hover:no-underline"
            >
              <FormattedMessage defaultMessage="Go to Scan" id="Results / go to scan" />
            </a>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout className="lg:max-w-4xl">
      <Helmet
        title={intl.formatMessage({
          defaultMessage: 'Scan results - Scrubed',
          id: 'Results / page title',
        })}
      />

      <PageHeadline
        header={<FormattedMessage defaultMessage="Scan results" id="Results / header" />}
        subheader={
          <FormattedMessage
            defaultMessage="Preview posts flagged for deletion. Review and confirm before we remove anything."
            id="Results / subheader"
          />
        }
      />

      {loading ? (
        <div className="flex items-center gap-2 rounded-lg border bg-card p-8 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <FormattedMessage defaultMessage="Loading results…" id="Results / loading" />
        </div>
      ) : error ? (
        <div className="rounded-lg border border-destructive bg-destructive/10 p-4" role="alert">
          <Paragraph className="text-destructive">{error.message}</Paragraph>
        </div>
      ) : !scan ? (
        <div className="rounded-lg border bg-card p-8">
          <Paragraph className="text-center text-muted-foreground">
            <FormattedMessage
              defaultMessage="Scan not found or still in progress."
              id="Results / not found"
            />
          </Paragraph>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border bg-card p-4">
            <Checkbox
              label={<FormattedMessage defaultMessage="Select all" id="Results / select all" />}
              checked={posts.length > 0 && selectedIds.size === posts.length}
              onCheckedChange={toggleSelectAll}
            />
            <Button
              variant="destructive"
              onClick={handleDeleteSelected}
              disabled={selectedIds.size === 0 || deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <FormattedMessage defaultMessage="Deleting…" id="Results / deleting" />
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  <FormattedMessage
                    defaultMessage="Delete selected ({count})"
                    id="Results / delete selected"
                    values={{ count: selectedIds.size }}
                  />
                </>
              )}
            </Button>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-lg border bg-card p-8">
              <Paragraph className="text-center text-muted-foreground">
                <FormattedMessage
                  defaultMessage="No posts in this scan."
                  id="Results / empty"
                />
              </Paragraph>
            </div>
          ) : (
            <ul className="space-y-2">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="flex items-start gap-4 rounded-lg border bg-card p-4"
                >
                  <Checkbox
                    checked={selectedIds.has(post.id)}
                    onCheckedChange={() => toggleSelect(post.id)}
                    aria-label="Select post"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{post.text || '(no text)'}</p>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span>
                        <FormattedMessage defaultMessage="Risk" id="Results / risk" />: {post.riskScore}
                      </span>
                      <span>
                        <FormattedMessage defaultMessage="Engagement" id="Results / engagement" />:{' '}
                        {post.engagementCount}
                      </span>
                      <span>
                        {post.postedAt
                          ? new Intl.DateTimeFormat(undefined, {
                              dateStyle: 'medium',
                            }).format(new Date(post.postedAt))
                          : '-'}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </PageLayout>
  );
};
