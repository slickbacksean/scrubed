import { useMutation, useQuery } from '@apollo/client';

import {
  connectScrubedAccountMutation,
  queueScrubedDeletionsMutation,
  scrubedAccountsQuery,
  scrubedDeletionsQuery,
  scrubedScanQuery,
  scrubedUsageQuery,
  startScrubedScanMutation,
} from './scrubed.graphql';

export function useScrubedAccounts() {
  return useQuery(scrubedAccountsQuery);
}

export function useScrubedUsage() {
  return useQuery(scrubedUsageQuery);
}

export function useScrubedScan(scanId: string | null, options?: { skip?: boolean }) {
  return useQuery(scrubedScanQuery, {
    variables: { scanId: scanId ?? '' },
    skip: !scanId || options?.skip,
  });
}

export function useScrubedDeletions() {
  return useQuery(scrubedDeletionsQuery);
}

export function useConnectScrubedAccount() {
  return useMutation(connectScrubedAccountMutation);
}

export function useStartScrubedScan() {
  return useMutation(startScrubedScanMutation);
}

export function useQueueScrubedDeletions() {
  return useMutation(queueScrubedDeletionsMutation);
}
