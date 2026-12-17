/**
 * PROTOTYPE DATA FILLER — the single source of truth for mockup mode.
 *
 * Everything the app renders in prototype mode comes from this file. Each export
 * is typed against the pinned OpenAPI contract (`src/api/schema/generated.d.ts`),
 * so `npm run typecheck` fails if a value here drifts from the backend shape.
 *
 * To restyle the prototype, edit the values below — no screen changes needed:
 * - `profile` drives Home and Profile (name, avatar, bio).
 * - `missions` drives Explore, Practice, Journey, the mission detail screen, and
 *   every recommendation title/summary.
 * - `activity` + `learningPreferences` + `progressBaseline` drive Home, Progress,
 *   and Rewards (level, XP, streak, daily goal).
 * - `achievements` drives the Rewards and Profile badge lists.
 * - `submissions` + `assessments` drive Learning History, submission details, and
 *   the dashboard summary counts.
 * - `progressionPolicy.status` switches every "provisional" copy path; set it to
 *   `'provisional'` to screenshot that state.
 *
 * Timestamps are authored (not generated) so screenshots render identical
 * content on every run. Update them if you want the prototype to look "today".
 *
 * See src/mock/README.md for how the filler is served and how to reset it.
 */

/** @typedef {import('../api/schema/generated').components['schemas']} Schemas */

/**
 * A mission fixture. The summary fields feed list screens; `instructions` and
 * `rubric` feed the mission detail screen.
 *
 * @typedef {Schemas['MissionSummary'] & {
 *   instructions: string,
 *   rubric: NonNullable<Schemas['MissionDetailResponse']['data']['rubric']>,
 * }} MissionFixture
 */

/** @typedef {'submitted' | 'assessment_pending' | 'needs_review' | 'completed' | 'assessment_failed'} SubmissionStatus */

/**
 * Submission fixture. `rubricVersion`, `mission`, and `submittedAt` are derived
 * from `missions` and this `createdAt`, so the same record renders consistently
 * on Learning History, the mission screen, and the submission detail screen.
 *
 * @typedef {{
 *   id: string,
 *   missionId: string,
 *   content: string,
 *   status: SubmissionStatus,
 *   createdAt: string,
 * }} SubmissionFixture
 */

/** @typedef {'queued' | 'processing' | 'draft_ready' | 'needs_review' | 'finalized' | 'failed'} AssessmentStatus */

/**
 * Assessment fixture, keyed by submission id. Keep `status` consistent with the
 * submission's `status` (see the mapping comment above `assessments`).
 *
 * @typedef {{
 *   id: string,
 *   status: AssessmentStatus,
 *   isFinal: boolean,
 *   createdAt: string,
 *   updatedAt: string,
 * }} AssessmentFixture
 */

/** Base URL pattern for prototype avatar/mascot artwork (600x600 square PNG). Swap for hosted images. */
export const placeholderImageUrl = 'https://placehold.co/600x600.png';

/** Signed-in student identity used by the prototype auth provider. */
export const account = {
  displayName: 'Ayu Pratama',
  email: 'ayu.pratama@smkn2-sby.sch.id',
  id: '6f2a1c74-8b90-4d3e-9f51-2ac7e0b41d88',
};

/** @type {Schemas['Profile']} */
export const profile = {
  avatarUrl: placeholderImageUrl,
  bio: 'Grade XII · Accounting & Institutional Finance · SMK Negeri 2 Surabaya · Preparing for PKL & junior finance roles.',
  createdAt: '2026-09-01T02:15:00.000Z',
  displayName: 'Ayu Pratama',
  id: account.id,
  updatedAt: '2026-12-16T01:05:00.000Z',
};

/**
 * Additional Indonesian SMK student personas for demos, UI mockups, and account
 * switching previews. `account` and `profile` above remain the active session.
 *
 * @type {Array<{ email: string, profile: Schemas['Profile'] }>}
 */
export const demoStudents = [
  {
    email: account.email,
    profile,
  },
  {
    email: 'rizky.ramadhan@smktelkom-mlg.sch.id',
    profile: {
      avatarUrl: placeholderImageUrl,
      bio: 'Grade XI · Software Engineering (RPL) · SMK Telkom Malang · Practising bug triage and clear technical notes.',
      createdAt: '2026-09-10T04:00:00.000Z',
      displayName: 'Rizky Ramadhan',
      id: 'b84e2d19-5c07-4a83-9e14-7f3a6c90d215',
      updatedAt: '2026-12-15T11:20:00.000Z',
    },
  },
  {
    email: 'kartika.putu@smkn3dps.sch.id',
    profile: {
      avatarUrl: placeholderImageUrl,
      bio: 'Grade XII · Hospitality & Front Office · SMK Negeri 3 Denpasar · Building service recovery and guest communication skills.',
      createdAt: '2026-09-14T06:30:00.000Z',
      displayName: 'Ni Luh Putu Kartika',
      id: 'd19c7a45-2e86-4b12-8d50-4b6f9e23a8c1',
      updatedAt: '2026-12-14T08:45:00.000Z',
    },
  },
  {
    email: 'bagas.prakoso@alumni.smkn1bks.sch.id',
    profile: {
      avatarUrl: placeholderImageUrl,
      bio: 'Class of 2026 Graduate · Logistics & Warehouse Ops · SMK Negeri 1 Bekasi · Focused on stock control and dispatch handovers.',
      createdAt: '2026-10-02T01:45:00.000Z',
      displayName: 'Bagas Prakoso',
      id: 'e52f0b68-9a31-4c74-8b27-3c1d8f40e9a4',
      updatedAt: '2026-12-13T14:10:00.000Z',
    },
  },
];


/** Timestamp reported as "generated at" by dashboard and recommendation payloads. */
export const generatedAt = '2026-12-16T01:30:00.000Z';

/**
 * Stable mission identifiers, so submissions, recommendations, and detail
 * screens can cross-reference the same records without repeating literals.
 */
export const missionIds = {
  budgetSpreadsheet: '4a1d2f60-6c08-4d21-9d10-2e51b7c9a301',
  bugFixBrief: '8f5c2a97-4d61-4b73-9e28-3c05a1d7f6b8',
  complaintResponse: '7b2e4a81-9d34-4f52-8c66-1f3a0d5e7b02',
  invoiceDiscrepancy: '1c9f5d32-8a47-41d8-b0e2-6d7c4a13f903',
  portfolioPitch: '6e7c0a93-2b18-4d47-9f30-5a92c1e4b706',
  stockPriority: '2f8b1c47-3e59-4a63-8d71-9c04b2f6a504',
};


/**
 * Rubric version identifiers keyed by mission id. The version number comes from
 * the mission's `rubric.version`, so submissions always cite the rubric they
 * were written against.
 *
 * @type {Record<string, string>}
 */
export const rubricVersionIds = {
  [missionIds.budgetSpreadsheet]: 'f31a7c85-0d24-4b96-8e51-7a2c9f4d0b18',
  [missionIds.bugFixBrief]: 'b6f0d4a2-7e36-4c19-8b05-4d9271e3a6c8',
  [missionIds.complaintResponse]: 'c08e5b27-9a13-4d65-9b48-3e7f1c6250a4',
  [missionIds.invoiceDiscrepancy]: 'a52d9f13-4c78-4e02-8a96-2b5e7d310c4f',
  [missionIds.portfolioPitch]: 'd7c4a6e9-1b38-4f57-9d20-6e83b1a4c7f2',
  [missionIds.stockPriority]: 'e94b2d70-6f51-4a38-9c76-1d0a5e83b249',
};

/** Mission catalog: drives Explore, Practice, Journey, and recommendation copy. */
/** @type {MissionFixture[]} */
export const missions = [
  {
    id: missionIds.invoiceDiscrepancy,
    instructions:
      'Compare the supplier invoice against the purchase order. List every mismatch you find, state the corrected figure, and write a short note to the supplier explaining what must change before payment.',
    rubric: {
      criteria: [
        {
          description: 'Identifies every price, quantity, and tax mismatch.',
          key: 'accuracy',
          maxScore: 40,
          title: 'Finds the discrepancies',
          weight: 0.4,
        },
        {
          description: 'Corrected figures match the purchase order exactly.',
          key: 'correction',
          maxScore: 30,
          title: 'Corrects the document',
          weight: 0.3,
        },
        {
          description: 'Supplier note is clear, polite, and states the next step.',
          key: 'communication',
          maxScore: 30,
          title: 'Explains the correction',
          weight: 0.3,
        },
      ],
      version: 3,
    },
    slug: 'invoice-discrepancy',
    status: 'published',
    summary:
      'Reconcile a supplier invoice against the purchase order and report the mismatches before payment is released.',
    title: 'Find the invoice discrepancies',
  },
  {
    id: missionIds.complaintResponse,
    instructions:
      'A customer reports a late delivery. Draft a reply that acknowledges the issue, states what you can do within standard operating limits, and explains how the case will be escalated.',
    rubric: {
      criteria: [
        {
          description: 'Acknowledges the problem and the customer’s inconvenience.',
          key: 'empathy',
          maxScore: 30,
          title: 'Acknowledges the complaint',
          weight: 0.3,
        },
        {
          description: 'Offer stays inside the stated service policy limits.',
          key: 'policy',
          maxScore: 40,
          title: 'Stays within policy',
          weight: 0.4,
        },
        {
          description: 'Escalation note names the owner and the expected follow-up.',
          key: 'escalation',
          maxScore: 30,
          title: 'Escalates correctly',
          weight: 0.3,
        },
      ],
      version: 2,
    },
    slug: 'customer-complaint',
    status: 'published',
    summary:
      'Respond to a delayed-delivery complaint within service limits and write the escalation note your supervisor needs.',
    title: 'Answer a customer complaint',
  },
  {
    id: missionIds.stockPriority,
    instructions:
      'Stock is limited and three customer orders are waiting. Decide the order you will serve first, write down the reasoning you used, and note how you will tell the customers who wait longer.',
    rubric: {
      criteria: [
        {
          description: 'Priority decision follows the stated service criteria.',
          key: 'decision',
          maxScore: 40,
          title: 'Prioritises correctly',
          weight: 0.4,
        },
        {
          description: 'Rationale references the criteria instead of personal preference.',
          key: 'rationale',
          maxScore: 30,
          title: 'Explains the decision',
          weight: 0.3,
        },
        {
          description: 'Customer messages are honest and give a clear timeline.',
          key: 'customers',
          maxScore: 30,
          title: 'Handles the waiting customers',
          weight: 0.3,
        },
      ],
      version: 1,
    },
    slug: 'stock-priority',
    status: 'published',
    summary:
      'Choose which waiting order to fulfil first when stock runs short, and justify the decision in writing.',
    title: 'Prioritise orders when stock is low',
  },
  {
    id: missionIds.bugFixBrief,
    instructions:
      'A user reports that the total on the order form is wrong. Reproduce the problem from the brief, describe the cause, and write the short technical note a teammate can follow.',
    rubric: {
      criteria: [
        {
          description: 'Problem is reproduced from the user brief without guessing.',
          key: 'reproduce',
          maxScore: 30,
          title: 'Reproduces the issue',
          weight: 0.3,
        },
        {
          description: 'Cause explanation matches the evidence collected.',
          key: 'diagnosis',
          maxScore: 40,
          title: 'Diagnoses the cause',
          weight: 0.4,
        },
        {
          description: 'Technical note lets another person verify the fix.',
          key: 'documentation',
          maxScore: 30,
          title: 'Documents the fix',
          weight: 0.3,
        },
      ],
      version: 1,
    },
    slug: 'order-form-bug',
    status: 'published',
    summary:
      'Fix a miscalculated order total from a user report and document the cause for your team.',
    title: 'Fix a bug from a user brief',
  },
  {
    id: missionIds.budgetSpreadsheet,
    instructions:
      'Build a one-month budget for a small school event from the figures provided. Total each category, flag the overspend, and recommend two changes that bring the plan back under budget.',
    rubric: {
      criteria: [
        {
          description: 'Every category total is calculated correctly.',
          key: 'totals',
          maxScore: 40,
          title: 'Totals are correct',
          weight: 0.4,
        },
        {
          description: 'The overspent category is identified with evidence.',
          key: 'analysis',
          maxScore: 30,
          title: 'Finds the overspend',
          weight: 0.3,
        },
        {
          description: 'Recommendations are realistic and add up to the savings needed.',
          key: 'recommendation',
          maxScore: 30,
          title: 'Recommends adjustments',
          weight: 0.3,
        },
      ],
      version: 1,
    },
    slug: 'event-budget-plan',
    status: 'published',
    summary:
      'Prepare a monthly event budget, locate the overspend, and recommend two realistic corrections.',
    title: 'Build an event budget',
  },
  {
    id: missionIds.portfolioPitch,
    instructions:
      'Write a short introduction for your work portfolio. State the role you are targeting, describe one project as evidence, and explain what you want to learn next.',
    rubric: {
      criteria: [
        {
          description: 'Target role and goal are stated in the first lines.',
          key: 'clarity',
          maxScore: 30,
          title: 'States the goal clearly',
          weight: 0.3,
        },
        {
          description: 'Evidence describes what the student personally did.',
          key: 'evidence',
          maxScore: 40,
          title: 'Shows real evidence',
          weight: 0.4,
        },
        {
          description: 'Next learning step is specific and believable.',
          key: 'growth',
          maxScore: 30,
          title: 'Shows growth',
          weight: 0.3,
        },
      ],
      version: 1,
    },
    slug: 'portfolio-pitch',
    status: 'published',
    summary:
      'Introduce yourself and one project in writing so a recruiter understands the role you are preparing for.',
    title: 'Pitch your portfolio',
  },
];

/** Career goals shown on the Settings screen; exactly one is primary. */
/** @type {Schemas['CareerGoalsResponse']['data']} */
export const careerGoals = [
  {
    createdAt: '2026-10-04T03:20:00.000Z',
    description: 'Handle invoices, purchase orders, and monthly reporting.',
    id: '5b8e1d47-9c02-4a36-8f51-7d3e0b2a9c41',
    isPrimary: true,
    title: 'Finance administration',
    updatedAt: '2026-12-02T02:40:00.000Z',
  },
  {
    createdAt: '2026-10-04T03:24:00.000Z',
    description: 'Support customers in retail and hospitality settings.',
    id: 'c2f7a034-5e18-4d29-9b63-1a84e7d05f36',
    isPrimary: false,
    title: 'Customer service',
    updatedAt: '2026-11-18T04:10:00.000Z',
  },
];

/** Learning preferences drive the daily goal copy on Home, Progress, and Rewards. */
/** @type {Schemas['LearningPreferencesResponse']['data']} */
export const learningPreferences = {
  dailyXpGoal: 60,
  timezone: 'Asia/Jakarta',
  updatedAt: '2026-12-05T00:30:00.000Z',
};

/**
 * Progression baseline: the totals the mock API serves for the signed-in
 * student. The dashboard, progress, and rewards screens all read these values.
 */
export const progressionBaseline = {
  currentStreak: 6,
  lastActivityDate: '2026-12-16',
  level: 4,
  longestStreak: 11,
  totalXp: 1480,
};

/**
 * Daily activity history, newest first. Feeds Learning History and the Recent
 * Daily Activity card on the Progress screen.
 *
 * @type {Schemas['DailyActivityHistoryResponse']['data']}
 */
export const activity = [
  { date: '2026-12-16', submissionsCompleted: 1, xpEarned: 45 },
  { date: '2026-12-15', submissionsCompleted: 2, xpEarned: 80 },
  { date: '2026-12-14', submissionsCompleted: 1, xpEarned: 40 },
  { date: '2026-12-12', submissionsCompleted: 1, xpEarned: 35 },
  { date: '2026-12-11', submissionsCompleted: 2, xpEarned: 70 },
  { date: '2026-12-10', submissionsCompleted: 1, xpEarned: 30 },
  { date: '2026-12-09', submissionsCompleted: 1, xpEarned: 25 },
];

/** Achievement catalog straight from the progression policy. */
export const achievementCatalog = [
  {
    code: 'first_submission',
    description: 'Submit your first mission response.',
    metric: 'submissions_completed',
    threshold: 1,
    title: 'First Step',
  },
  {
    code: 'three_day_streak',
    description: 'Practise three days in a row.',
    metric: 'current_streak',
    threshold: 3,
    title: 'Getting Consistent',
  },
  {
    code: 'seven_day_streak',
    description: 'Practise seven days in a row.',
    metric: 'current_streak',
    threshold: 7,
    title: 'Week of Practice',
  },
  {
    code: 'xp_1000',
    description: 'Earn 1,000 XP across your missions.',
    metric: 'total_xp',
    threshold: 1000,
    title: 'Momentum Builder',
  },
  {
    code: 'four_missions',
    description: 'Complete four mission responses.',
    metric: 'completed_missions',
    threshold: 4,
    title: 'Career Explorer',
  },
];

/**
 * Submission fixtures, newest first. `rubricVersion`, `mission`, and
 * `submittedAt` are derived from `missions` and the `createdAt` values below.
 *
 * @type {SubmissionFixture[]}
 */
export const submissions = [
  {
    content:
      'Invoice INV-2291 lists 24 units at Rp 18,500 while the purchase order records 20 units at Rp 18,500. The tax line also uses 24 units, so it overstates the total by Rp 74,000.',
    createdAt: '2026-12-16T01:12:00.000Z',
    id: '3e9b7c14-6a05-4d82-9f31-8c27b0e5a4d9',
    missionId: missionIds.invoiceDiscrepancy,
    status: 'completed',
  },
  {
    content:
      'I am sorry the delivery arrived two days late. I can arrange priority shipping for your next order at no cost, and I have escalated the courier delay to our logistics supervisor for review.',
    createdAt: '2026-12-15T07:45:00.000Z',
    id: 'b1d4f820-9c37-4e15-8a62-5f0b3d719c48',
    missionId: missionIds.complaintResponse,
    status: 'needs_review',
  },
  {
    content:
      'I would fulfil the school order first: it has the earliest agreed delivery date and the largest penalty for late delivery. The two smaller retail orders can wait until Friday, and I will tell those customers today with a confirmed date.',
    createdAt: '2026-12-15T02:20:00.000Z',
    id: '7c05a93e-2d81-4b46-9e70-1a6c8f24d5b3',
    missionId: missionIds.stockPriority,
    status: 'assessment_pending',
  },
  {
    content:
      'Category totals: venue Rp 4,500,000; consumption Rp 3,200,000; documentation Rp 1,100,000. The documentation line is Rp 300,000 over budget, so I would reduce printed banners and reuse last year’s backdrop.',
    createdAt: '2026-12-14T23:58:00.000Z',
    id: 'f68a2d91-4b70-4c39-9a15-3e0d7c82b641',
    missionId: missionIds.budgetSpreadsheet,
    status: 'submitted',
  },
];

/**
 * Assessments keyed by submission id, consistent with each submission status:
 * completed -> finalized, needs_review -> needs_review, assessment_pending ->
 * draft_ready, submitted -> queued.
 *
 * @type {Record<string, AssessmentFixture>}
 */
export const assessments = {
  [submissions[0].id]: {
    createdAt: '2026-12-16T01:14:00.000Z',
    id: '0d71b4e6-3a52-4c98-9f10-6b8e2d4705ac',
    isFinal: true,
    status: 'finalized',
    updatedAt: '2026-12-16T01:26:00.000Z',
  },
  [submissions[1].id]: {
    createdAt: '2026-12-15T07:47:00.000Z',
    id: 'ab36f908-5e14-4d27-8c95-2f7a0b613e4d',
    isFinal: false,
    status: 'needs_review',
    updatedAt: '2026-12-15T08:05:00.000Z',
  },
  [submissions[2].id]: {
    createdAt: '2026-12-15T02:22:00.000Z',
    id: '5c9e0a72-8d41-4b63-9a28-7e1f405c36b9',
    isFinal: false,
    status: 'draft_ready',
    updatedAt: '2026-12-15T02:34:00.000Z',
  },
  [submissions[3].id]: {
    createdAt: '2026-12-15T00:01:00.000Z',
    id: '82f4d1b5-6c39-4e70-8b12-9a35406f7d2e',
    isFinal: false,
    status: 'queued',
    updatedAt: '2026-12-15T00:01:00.000Z',
  },
};

/**
 * Progression policy. `status: 'provisional'` switches the provisional copy
 * paths on Home, Progress, and Rewards; flip it to `'approved'` to screenshot
 * the approved state.
 *
 * @type {Schemas['ProgressionPolicyResponse']['data']}
 */
export const progressionPolicy = {
  achievements: achievementCatalog,
  activeXpRewards: {
    mission_submission_created: 25,
    mission_completed: 45,
  },
  defaultDailyXpGoal: 60,
  defaultTimezone: 'Asia/Jakarta',
  levelThresholds: [0, 250, 600, 1050, 1600, 2300],
  maximumDailyXpGoal: 200,
  minimumDailyXpGoal: 20,
  status: 'approved',
  streakGraceDays: 1,
  xpRewards: {
    mission_completed: 60,
    mission_submission_created: 35,
  },
};

/** @type {Schemas['HealthResponse']} */
export const health = {
  runtime: 'cloudflare-workers',
  service: 'skillbridge-backend',
  status: 'ok',
};

/** @type {Schemas['DatabaseHealthResponse']} */
export const databaseHealth = {
  database: 'reachable',
  status: 'ok',
};

