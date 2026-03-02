import { gql } from '../../graphql';

/**
 * @category graphql
 */
export const scrubedAccountsQuery = gql(/* GraphQL */ `
  query scrubedAccountsQuery {
    scrubedAccounts {
      id
      platform
      handle
      connectedAt
    }
  }
`);

/**
 * @category graphql
 */
export const scrubedUsageQuery = gql(/* GraphQL */ `
  query scrubedUsageQuery {
    scrubedUsage {
      postsScanned
      postsDeleted
      riskAvg
    }
  }
`);

/**
 * @category graphql
 */
export const scrubedScanQuery = gql(/* GraphQL */ `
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
`);

/**
 * @category graphql
 */
export const scrubedDeletionsQuery = gql(/* GraphQL */ `
  query scrubedDeletionsQuery {
    scrubedDeletions {
      id
      status
      attemptedAt
      succeededAt
      errorMsg
      post {
        id
        platformPostId
        text
        riskScore
      }
    }
  }
`);

/**
 * @category graphql
 */
export const connectScrubedAccountMutation = gql(/* GraphQL */ `
  mutation connectScrubedAccountMutation($platform: String!, $oauthCode: String!, $redirectUri: String) {
    connectScrubedAccount(platform: $platform, oauthCode: $oauthCode, redirectUri: $redirectUri) {
      account {
        id
        platform
        handle
        connectedAt
      }
    }
  }
`);

/**
 * @category graphql
 */
export const startScrubedScanMutation = gql(/* GraphQL */ `
  mutation startScrubedScanMutation($accountId: ID!) {
    startScrubedScan(accountId: $accountId) {
      scan {
        id
        status
        createdAt
      }
    }
  }
`);

/**
 * @category graphql
 */
export const queueScrubedDeletionsMutation = gql(/* GraphQL */ `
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
`);
