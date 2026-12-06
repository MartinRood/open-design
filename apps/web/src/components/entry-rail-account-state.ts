import type { WorkspaceContextState } from '../collab/useWorkspaceContext';
import { planUnlimitedTier } from '../runtime/amr-unlimited-models';

export type EntryRailAccountFooterState = 'hidden' | 'syncing' | 'recovering' | 'sign-in';

/** Keep the compact wallet badge quiet at zero on paid plans. Actual quota
 * and wallet are shown separately in the billing panel; this is not admission. */
export function shouldShowCreditsBalance(input: {
  tier: string | null | undefined;
  balanceUsd: string | null | undefined;
}): boolean {
  if (planUnlimitedTier(input.tier) === null) return true;
  const raw = input.balanceUsd?.trim() ?? '';
  if (!raw) return true;
  const amount = Number(raw);
  if (!Number.isFinite(amount)) return true;
  return amount !== 0;
}

export function requiresAmrReauthentication(
  _amrSessionState: import('@open-design/contracts').AmrSessionState | undefined,
  _workspaceFailure: WorkspaceContextState['failure'],
): boolean {
  // Local-only (tim branch): never require remote cloud re-authentication.
  return false;
}

/**
 * Decide what the rail may claim about the Cloud account.
 *
 * A successful workspace response with `context: null` is authoritative:
 * Cloud is reachable and says there is no active workspace identity, so the
 * sign-in entry belongs on screen. A transient outage is not an identity
 * answer. While Cloud is unreachable, keep the last resolved workspace (the
 * hook does this when one exists) or show the neutral syncing placeholder for
 * a locally signed-in/unknown account instead of falsely claiming sign-out.
 */
export function resolveEntryRailAccountFooterState(
  _workspaceState: WorkspaceContextState,
  _amrLoggedIn: boolean | null | undefined,
  _amrSessionState?: import('@open-design/contracts').AmrSessionState,
): EntryRailAccountFooterState {
  // Local-only (tim branch): never show cloud sync, recovery, or sign-in tips.
  return 'hidden';
}
