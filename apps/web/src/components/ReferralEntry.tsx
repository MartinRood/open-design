import { parseReferralSummary } from '@open-design/contracts';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReferralAnalytics } from '../analytics/referral';
import { useI18n } from '../i18n';
import { openReferralActivity } from '../runtime/referral-navigation';
import { getReferralEntryCopy } from './referral-entry-copy';
import styles from './ReferralEntry.module.css';

type EntryState = { active: boolean; profile: string | null; scopeKey: string };
const ReferralEntryContext = createContext<EntryState>({ active: false, profile: null, scopeKey: "" });

export function ReferralEntryProvider({ children }: { accountId: string | null; profile: string | null; children: ReactNode }) {
  // Local-only (tim branch): disable cloud referral polling and promo banner.
  return <>{children}</>;
}

export function ReferralEntry(_props: { compact?: boolean }) {
  // Local-only (tim branch): hide "Share OpenDesign / Earn reset cards" card.
  return null;
}
