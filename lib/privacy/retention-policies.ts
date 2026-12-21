/**
 * Data Retention Policies
 * 
 * Defines data retention periods in compliance with GDPR and Dutch law
 * All periods are in days
 */

export interface RetentionPolicy {
  dataType: string
  retentionDays: number
  description: string
  legalBasis: string
  exceptions?: string[]
}

/**
 * Data retention policies per GDPR and Dutch law requirements
 */
export const RETENTION_POLICIES: RetentionPolicy[] = [
  {
    dataType: 'verification_documents',
    retentionDays: 28, // 4 weeks per Dutch law (UAVG)
    description: 'Identity verification document payloads (scrubbed after retention; approval confirmation retained)',
    legalBasis: 'Dutch law requires retention for 4 weeks after verification for fraud prevention',
    exceptions: [
      'May be retained longer if required for ongoing legal proceedings',
      'users.identity_verified_at and approved status stubs are retained as non-document confirmation',
    ]
  },
  {
    dataType: 'inactive_accounts',
    retentionDays: 365, // 1 year per privacy policy / Dutch DPA guidance
    description: 'User accounts inactive for 1 year',
    legalBasis:
      'Privacy policy: accounts inactive for 1 year are anonymized; non-identifying analytics may be retained',
    exceptions: ['Warnings at 30 and 7 days before processing; users may log in to reset the clock']
  },
  {
    dataType: 'chat_messages',
    retentionDays: 365, // 1 year
    description: 'Chat messages between users',
    legalBasis: 'Contractual necessity for providing communication service',
    exceptions: ['May be retained longer if required for legal disputes']
  },
  {
    dataType: 'match_suggestions',
    retentionDays: 90, // 90 days
    description: 'Expired match suggestions',
    legalBasis: 'No longer necessary for matching purposes after expiry',
    exceptions: []
  },
  {
    dataType: 'reports',
    retentionDays: 365, // 1 year
    description: 'User reports (safety, harassment, etc.)',
    legalBasis: 'Legal obligation to maintain safety records',
    exceptions: ['Critical safety reports may be retained longer']
  },
  {
    dataType: 'bug_reports',
    retentionDays: 365, // 1 year
    description: 'Product bug reports and diagnostic snapshots (URL, device, console/network errors)',
    legalBasis: 'Legitimate interest in diagnosing and improving platform reliability',
    exceptions: ['May be anonymized for longer-term quality analysis']
  },
  {
    dataType: 'wish_board',
    retentionDays: 365,
    description: 'Domu Lab feature wishes, votes, and focus-group opt-ins',
    legalBasis: 'Legitimate interest in product discovery and improving the platform',
    exceptions: [
      'Hard-deleted after retention via data-retention/maintenance crons',
      'On account deletion: rows removed via ON DELETE CASCADE',
      'On inactivity anonymization: title/body scrubbed; votes/reports/dismissals removed',
    ],
  },
  {
    dataType: 'application_logs',
    retentionDays: 90, // 90 days
    description: 'Application and server logs',
    legalBasis: 'Legitimate interest in debugging and security monitoring',
    exceptions: ['Security-related logs may be retained longer']
  },
  {
    dataType: 'sentry_data',
    retentionDays: 90, // 90 days
    description: 'Error tracking data in Sentry',
    legalBasis: 'Legitimate interest in maintaining error logs for debugging',
    exceptions: ['Configurable via Sentry dashboard']
  },
  {
    dataType: 'analytics_events',
    retentionDays: 730, // 2 years (anonymized)
    description: 'Analytics events (anonymized)',
    legalBasis: 'Legitimate interest in understanding platform usage',
    exceptions: ['Data is anonymized before retention period']
  },
  {
    dataType: 'deleted_accounts',
    retentionDays: 30, // GDPR/AVG one-month erasure window
    description: 'Accounts marked for deletion',
    legalBasis: 'Grace period to allow account recovery before permanent erasure',
    exceptions: ['Verification documents retained for additional 4 weeks per Dutch law']
  },
  {
    dataType: 'email_unsubscribe_events',
    retentionDays: 90, // Same as application_logs — operational audit trail
    description: 'Audit log of email preference changes made via one-click unsubscribe links',
    legalBasis: 'Legitimate interest in deliverability auditing; minimised by truncated IP storage',
    exceptions: []
  },
  {
    dataType: 'domu_ai_chat_log',
    retentionDays: 365, // 1 year — same as chat_messages per DPIA §1.1.4
    description: 'Domu AI assistant conversation logs (user_message is personal data)',
    legalBasis: 'Contractual necessity for providing AI assistant feature; subject to GDPR Art. 17 erasure',
    exceptions: []
  },
  {
    dataType: 'feature_waitlist',
    retentionDays: 730, // 2 years
    description:
      'Email addresses submitted to feature waitlists (e.g. professional cohort sign-up). No user_id link — identified only by email.',
    legalBasis:
      'Consent (Art. 6(1)(a) GDPR) — user proactively submitted email to be notified about a specific feature',
    exceptions: [
      'Deleted immediately upon verified erasure request matching the submitted email',
      'Entries without a matching auth account cannot be auto-exported via DSAR; manual erasure process applies',
    ],
  },
  {
    dataType: 'verification_nudge_state',
    retentionDays: 365, // 1 year — same as inactive_accounts; wiped on inactivity processing
    description:
      'Per-user soft-verification nudge cadence state (impression count, cadence stage, last action). Deleted via ON DELETE CASCADE on account deletion.',
    legalBasis:
      'Legitimate interest (Art. 6(1)(f) GDPR) — necessary for appropriate nudge frequency management',
    exceptions: ['Wiped when account is anonymized for inactivity'],
  },
  {
    dataType: 'registration_funnel',
    retentionDays: 730, // 2 years — used for cohort analysis; wiped on account deletion via CASCADE
    description:
      'Registration funnel milestone timestamps and progress rows per user. Deleted via ON DELETE CASCADE on account deletion; anonymized on inactivity.',
    legalBasis:
      'Legitimate interest (Art. 6(1)(f) GDPR) — cohort bottleneck analysis to improve onboarding',
    exceptions: ['Rows deleted on inactivity anonymization to minimize pseudonymous behavioral data'],
  },
  {
    dataType: 'vibe_check',
    retentionDays: 365, // 1 year — anonymous funnel data; no user_id column
    description:
      'Anonymous vibe-check responses and events (session_id, university, city, lifestyle answers). No direct user_id link.',
    legalBasis:
      'Legitimate interest (Art. 6(1)(f) GDPR) — aggregate marketing funnel and housing-compatibility research',
    exceptions: ['No individual erasure path since no user_id; aggregate only after 1 year'],
  },
  {
    dataType: 'tour_bookings',
    retentionDays: 365, // 1 year after updated_at
    description:
      'Housing viewing / tour booking records (contact_name, contact_phone, contact_email, notes, special_requests linked to user_id). Deleted on account deletion via ON DELETE CASCADE.',
    legalBasis:
      'Contractual necessity (Art. 6(1)(b) GDPR) — booking data needed during the housing transaction; purge PII columns on inactivity anonymisation; full row purge after 1 year from last update.',
    exceptions: [
      'PII columns (contact_name, contact_phone, contact_email, notes, special_requests) scrubbed earlier on inactivity anonymisation',
      'Rows deleted on account deletion via ON DELETE CASCADE',
    ],
  },
  {
    dataType: 'group_feedback',
    retentionDays: 365, // 1 year — same as chat messages and safety reports
    description:
      'User feedback submitted when leaving a group chat (feedback_type, reason TEXT, category_issues JSONB). reason is user-authored personal data.',
    legalBasis:
      'Legitimate interest (Art. 6(1)(f) GDPR) — aggregate roommate-compatibility quality improvement; reason column scrubbed on inactivity anonymisation.',
    exceptions: [
      'reason TEXT column scrubbed on inactivity anonymisation; aggregate columns (feedback_type, category_issues) may be retained longer for research',
      'Rows deleted on account deletion via ON DELETE CASCADE',
    ],
  },
  {
    dataType: 'housing_applications',
    retentionDays: 365, // PII columns scrubbed after 1 year of account inactivity; structural rows retained as housing transaction record
    description:
      'Housing application records including motivation_letter (user-authored personal statement) and rejection_note (host-authored text about the applicant). Both columns are personal data confirmed by DSAR export section 23.',
    legalBasis:
      'Contractual necessity (Art. 6(1)(b) GDPR) — housing transaction record; motivation_letter and rejection_note scrubbed on inactivity anonymisation after the contractual purpose ends.',
    exceptions: [
      'motivation_letter and rejection_note scrubbed on inactivity anonymisation (1-year threshold)',
      'Full rows deleted on account deletion via ON DELETE CASCADE on user_id FK',
      'Structural fields (status, scores, timestamps) may be retained as anonymised housing transaction records',
    ],
  },
]

/**
 * Get retention policy for a specific data type
 */
export function getRetentionPolicy(dataType: string): RetentionPolicy | undefined {
  return RETENTION_POLICIES.find(policy => policy.dataType === dataType)
}

/**
 * Calculate expiration date for a data record
 */
export function calculateRetentionExpiry(createdAt: Date, dataType: string): Date {
  const policy = getRetentionPolicy(dataType)
  if (!policy) {
    throw new Error(`No retention policy found for data type: ${dataType}`)
  }

  const expiryDate = new Date(createdAt)
  expiryDate.setDate(expiryDate.getDate() + policy.retentionDays)
  return expiryDate
}

/**
 * Check if a data record has expired based on retention policy
 */
export function isDataExpired(createdAt: Date, dataType: string): boolean {
  const expiryDate = calculateRetentionExpiry(createdAt, dataType)
  return new Date() > expiryDate
}

/**
 * Get all data types that should be purged
 */
export function getDataTypesForPurge(): string[] {
  return RETENTION_POLICIES
    .filter(policy => !policy.exceptions || policy.exceptions.length === 0)
    .map(policy => policy.dataType)
}

/**
 * Dutch law specific retention requirements
 */
export const DUTCH_LAW_RETENTION = {
  VERIFICATION_DOCUMENTS_DAYS: 28, // 4 weeks per UAVG
  MINIMUM_ACCOUNT_RETENTION_DAYS: 30, // Minimum retention for account data
  REPORT_RETENTION_DAYS: 365 // Safety reports
} as const

