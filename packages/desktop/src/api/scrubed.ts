import { graphqlRequest } from "./graphql";

export interface Account {
  id: string;
  platform: string;
  handle: string;
  connectedAt: string;
}

export interface Post {
  id: string;
  platformPostId: string;
  text: string;
  engagementCount: number;
  postedAt: string;
  riskScore: number;
  flagged: boolean;
  deletedAt: string | null;
}

export interface Scan {
  id: string;
  status: string;
  createdAt: string;
  completedAt: string | null;
  account: { id: string; platform: string; handle: string };
  posts: Post[];
}

export interface Usage {
  postsScanned: number;
  postsDeleted: number;
  riskAvg: number;
}

const SCRUBED_ACCOUNTS = `
  query scrubedAccountsQuery {
    scrubedAccounts {
      id
      platform
      handle
      connectedAt
    }
  }
`;

const SCRUBED_USAGE = `
  query scrubedUsageQuery {
    scrubedUsage {
      postsScanned
      postsDeleted
      riskAvg
    }
  }
`;

const SCRUBED_SCAN = `
  query scrubedScanQuery($scanId: ID!) {
    scrubedScan(scanId: $scanId) {
      id
      status
      createdAt
      completedAt
      account {
        id
        platform
        handle
      }
      posts {
        id
        platformPostId
        text
        engagementCount
        postedAt
        riskScore
        flagged
        deletedAt
      }
    }
  }
`;

const CONNECT_ACCOUNT = `
  mutation connectScrubedAccountMutation($platform: String!, $oauthCode: String!) {
    connectScrubedAccount(platform: $platform, oauthCode: $oauthCode) {
      account {
        id
        platform
        handle
        connectedAt
      }
    }
  }
`;

const START_SCAN = `
  mutation startScrubedScanMutation($accountId: ID!) {
    startScrubedScan(accountId: $accountId) {
      scan {
        id
        status
        createdAt
      }
    }
  }
`;

const QUEUE_DELETIONS = `
  mutation queueScrubedDeletionsMutation($postIds: [ID]!) {
    queueScrubedDeletions(postIds: $postIds) {
      ok
      deletions {
        id
        status
        post {
          id
        }
      }
    }
  }
`;

export async function fetchAccounts(): Promise<Account[]> {
  const res = await graphqlRequest<{ scrubedAccounts: Account[] }>(SCRUBED_ACCOUNTS);
  return res.data?.scrubedAccounts ?? [];
}

export async function fetchUsage(): Promise<Usage | null> {
  const res = await graphqlRequest<{ scrubedUsage: Usage }>(SCRUBED_USAGE);
  return res.data?.scrubedUsage ?? null;
}

export async function fetchScan(scanId: string): Promise<Scan | null> {
  const res = await graphqlRequest<{ scrubedScan: Scan }>(SCRUBED_SCAN, { scanId });
  return res.data?.scrubedScan ?? null;
}

export async function connectAccount(platform: string, oauthCode: string): Promise<Account | null> {
  const res = await graphqlRequest<{
    connectScrubedAccount: { account: Account };
  }>(CONNECT_ACCOUNT, { platform, oauthCode });
  return res.data?.connectScrubedAccount?.account ?? null;
}

export async function startScan(accountId: string): Promise<{ scanId: string } | null> {
  const res = await graphqlRequest<{
    startScrubedScan: { scan: { id: string; status: string; createdAt: string } };
  }>(START_SCAN, { accountId });
  const scan = res.data?.startScrubedScan?.scan;
  return scan ? { scanId: scan.id } : null;
}

export async function queueDeletions(postIds: string[]): Promise<boolean> {
  const res = await graphqlRequest<{ queueScrubedDeletions: { ok: boolean } }>(
    QUEUE_DELETIONS,
    { postIds }
  );
  return res.data?.queueScrubedDeletions?.ok ?? false;
}
