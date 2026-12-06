import { RailAccountRecoveryTip } from './CloudSignInTip';
import styles from './ProjectWorkspaceRecoveryTip.module.css';

/**
 * Keep a transient Workspace authority outage visible without replacing the
 * healthy local project data plane. This deliberately reuses the rail's
 * existing recovery language and status semantics.
 */
export function ProjectWorkspaceRecoveryTip() {
  // Local-only (tim branch): never render remote workspace recovery banner.
  return null;
}
