/**
 * PROTOTYPE API — the in-memory SkillBridge backend used in mockup mode.
 *
 * `src/api/skillbridge.js` selects this object when `isMockMode` is true, so
 * every screen keeps calling the same methods it uses against the live API. All
 * data comes from `./fixtures`, and the shapes mirror
 * `src/api/schema/generated.d.ts` so `npm run typecheck` guards the contract.
 *
 * Mutations (`updateProfile`, `replaceCareerGoals`, `createSubmission`,
 * `requestAssessment`) only change in-memory state, so a dev-server reload
 * resets the prototype. See src/mock/README.md.
 */

import { ApiError } from '../api/client';
import { mockLatencyMs } from './config';
import {
  account,
  achievementCatalog,
  activity,
  assessments,
  careerGoals,
  databaseHealth,
  generatedAt,
  health,
  learningPreferences,
  missions,
  profile,
  progressionBaseline,
  progressionPolicy,
  rubricVersionIds,
  submissions,
} from './fixtures';

/** @typedef {import('../api/schema/generated').components['schemas']} Schemas */
/** @typedef {import('./fixtures').MissionFixture} MissionFixture */
/** @typedef {import('./fixtures').SubmissionFixture} SubmissionFixture */
/** @typedef {import('./fixtures').AssessmentFixture} AssessmentFixture */

/**
 * @template T
 * @param {T} value
 * @returns {T}
 */
const clone = (value) => JSON.parse(JSON.stringify(value));

/** Mutable prototype state, seeded from the fixtures. */
const state = {
  assessments: /** @type {Record<string, AssessmentFixture>} */ (clone(assessments)),
  careerGoals: /** @type {Schemas['CareerGoalsResponse']['data']} */ (clone(careerGoals)),
  learningPreferences:
    /** @type {Schemas['LearningPreferencesResponse']['data']} */ (clone(learningPreferences)),
  profile: /** @type {Schemas['Profile']} */ (clone(profile)),
  submissions: /** @type {SubmissionFixture[]} */ (clone(submissions)),
};

let submissionCounter = 0;

/**
 * Simulated round trip so loading states, banners, and spinners stay visible.
 *
 * @param {AbortSignal} [signal]
 * @returns {Promise<void>}
 */
function settle(signal) {
  if (signal?.aborted) {
    return Promise.reject(abortError());
  }

  if (mockLatencyMs === 0) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, mockLatencyMs);

    function onAbort() {
      clearTimeout(timer);
      reject(abortError());
    }

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function abortError() {
  const error = new Error('The operation was aborted.');
  error.name = 'AbortError';
  return error;
}

/**
 * @param {number} status
 * @param {string} code
 * @param {string} message
 */
function notFound(status, code, message) {
  return new ApiError({ code, message, status });
}

/** @param {MissionFixture} mission @returns {Schemas['MissionSummary']} */
function toMissionSummary(mission) {
  return {
    id: mission.id,
    slug: mission.slug,
    status: mission.status,
    summary: mission.summary,
    title: mission.title,
  };
}

/** @param {string} missionId */
function findMission(missionId) {
  const mission = missions.find((item) => item.id === missionId);
  if (!mission) {
    throw notFound(404, 'MISSION_NOT_FOUND', 'That mission is not available.');
  }
  return mission;
}

/** @param {number} totalXp */
function levelFor(totalXp) {
  const thresholds = progressionPolicy.levelThresholds;
  let level = 1;
  thresholds.forEach((threshold, index) => {
    if (totalXp >= threshold) {
      level = index + 1;
    }
  });
  return level;
}

/** @returns {Schemas['LearningProgressResponse']['data']} */
function buildProgress() {
  const targetXp = state.learningPreferences.dailyXpGoal;
  const today = activity[0];
  const earnedXp = today.xpEarned;
  const remainingXp = Math.max(0, targetXp - earnedXp);

  return {
    currentStreak: progressionBaseline.currentStreak,
    dailyGoal: {
      activityDate: today.date,
      completed: earnedXp >= targetXp,
      earnedXp,
      remainingXp,
      targetXp,
      timezone: state.learningPreferences.timezone,
    },
    lastActivityDate: progressionBaseline.lastActivityDate,
    level: levelFor(progressionBaseline.totalXp),
    longestStreak: progressionBaseline.longestStreak,
    policyStatus: progressionPolicy.status,
    totalXp: progressionBaseline.totalXp,
  };
}

/** Achievement metric values, so unlocked flags never drift from the totals. */
function achievementMetrics() {
  const completed = state.submissions.filter((item) => item.status === 'completed').length;

  return {
    completed_missions: completed,
    current_streak: progressionBaseline.currentStreak,
    submissions_completed: state.submissions.length,
    total_xp: progressionBaseline.totalXp,
  };
}

/** @returns {Schemas['AchievementsResponse']['data']} */
function buildAchievements() {
  const metrics = /** @type {Record<string, number>} */ (achievementMetrics());

  return achievementCatalog.map((achievement) => {
    const unlocked = (metrics[achievement.metric] ?? 0) >= achievement.threshold;

    return {
      ...achievement,
      unlocked,
      unlockedAt: unlocked ? `${progressionBaseline.lastActivityDate}T02:00:00.000Z` : null,
    };
  });
}

/** @returns {Schemas['StudentDashboardResponse']['data']} */
function buildDashboard() {
  const progress = buildProgress();
  const completedMissions = state.submissions.filter((item) => item.status === 'completed').length;
  const startedMissions = new Set(state.submissions.map((item) => item.missionId)).size;
  const assessmentList = state.submissions
    .map((item) => state.assessments[item.id])
    .filter(Boolean);

  return {
    generatedAt,
    progression: {
      currentStreak: progress.currentStreak,
      dailyGoal: progress.dailyGoal,
      level: progress.level,
      longestStreak: progress.longestStreak,
      policyStatus: progress.policyStatus,
      totalXp: progress.totalXp,
    },
    recentSubmissions: state.submissions.slice(0, 3).map((item) => {
      const mission = findMission(item.missionId);
      const assessment = state.assessments[item.id] ?? null;

      return {
        assessment: assessment ? { isFinal: assessment.isFinal, status: assessment.status } : null,
        id: item.id,
        mission: { id: mission.id, slug: mission.slug, title: mission.title },
        status: item.status,
        submittedAt: item.createdAt,
      };
    }),
    summary: {
      assessments: {
        failed: assessmentList.filter((item) => item.status === 'failed').length,
        finalized: assessmentList.filter((item) => item.isFinal).length,
        provisional: assessmentList.filter((item) => !item.isFinal).length,
        total: assessmentList.length,
      },
      completedMissions,
      publishedMissionsAvailable: missions.filter((item) => item.status === 'published').length,
      startedMissions,
      submissionStatuses: {
        assessmentFailed: state.submissions.filter((item) => item.status === 'assessment_failed')
          .length,
        assessmentPending: state.submissions.filter((item) => item.status === 'assessment_pending')
          .length,
        completed: completedMissions,
        needsReview: state.submissions.filter((item) => item.status === 'needs_review').length,
        submitted: state.submissions.filter((item) => item.status === 'submitted').length,
      },
      totalSubmissions: state.submissions.length,
    },
  };
}

/**
 * Recommendations are derived from the primary career goal: mission copy that
 * shares keywords with the goal is ranked first, and the rest of the catalog is
 * offered as exploration. Mirrors the live
 * `career_goal_keyword_overlap_with_catalog_fallback` method.
 *
 * @returns {Schemas['MissionRecommendationsResponse']['data']}
 */
function buildRecommendations() {
  const primaryGoal = state.careerGoals.find((goal) => goal.isPrimary) ?? state.careerGoals[0];
  const goalText = primaryGoal
    ? `${primaryGoal.title} ${primaryGoal.description ?? ''}`.toLowerCase()
    : '';
  const goalTerms = goalText.split(/[^a-z]+/).filter((term) => term.length >= 4);

  const scored = missions.map((mission) => {
    const haystack = `${mission.title} ${mission.summary} ${mission.slug}`.toLowerCase();
    const matchedTerms = [...new Set(goalTerms.filter((term) => haystack.includes(term)))];
    return { matchedTerms, mission };
  });

  const fromGoal = scored.filter((entry) => entry.matchedTerms.length > 0);
  const fromCatalog = scored.filter((entry) => entry.matchedTerms.length === 0);

  const recommendations = [
    ...fromGoal.map((entry) => ({
      basis: /** @type {const} */ ('career_goal_match'),
      careerGoal: primaryGoal?.title ?? null,
      matchedTerms: entry.matchedTerms,
      missionId: entry.mission.id,
      reason: `Matches your ${primaryGoal?.title ?? 'career'} goal and builds evidence for it.`,
      slug: entry.mission.slug,
      summary: entry.mission.summary,
      title: entry.mission.title,
    })),
    ...fromCatalog.map((entry) => ({
      basis: /** @type {const} */ ('catalog_exploration'),
      careerGoal: null,
      matchedTerms: [],
      missionId: entry.mission.id,
      reason: 'Explore a different pathway to broaden your evidence of transferable skills.',
      slug: entry.mission.slug,
      summary: entry.mission.summary,
      title: entry.mission.title,
    })),
  ];

  return {
    generatedAt,
    method: 'career_goal_keyword_overlap_with_catalog_fallback',
    note: primaryGoal
      ? `Ranked by overlap with your primary goal "${primaryGoal.title}", then by catalog exploration.`
      : 'No career goal set yet, so missions are ordered for exploration.',
    recommendations,
  };
}

/** @param {SubmissionFixture} fixture @returns {Schemas['Submission']} */
function toSubmission(fixture) {
  return {
    content: fixture.content,
    createdAt: fixture.createdAt,
    id: fixture.id,
    missionId: fixture.missionId,
    rubricVersionId: rubricVersionIds[fixture.missionId] ?? '',
    status: fixture.status,
  };
}

/** @param {string} submissionId */
function findSubmission(submissionId) {
  const fixture = state.submissions.find((item) => item.id === submissionId);
  if (!fixture) {
    throw notFound(404, 'SUBMISSION_NOT_FOUND', 'That submission is not available.');
  }
  return fixture;
}

/** @param {string} submissionId @returns {Schemas['SubmissionDetailResponse']['data']} */
function buildSubmissionDetail(submissionId) {
  const fixture = findSubmission(submissionId);
  const mission = findMission(fixture.missionId);
  const assessment = state.assessments[fixture.id] ?? null;

  return {
    content: fixture.content,
    id: fixture.id,
    latestAssessment: assessment
      ? {
          createdAt: assessment.createdAt,
          id: assessment.id,
          isFinal: assessment.isFinal,
          status: assessment.status,
          updatedAt: assessment.updatedAt,
        }
      : null,
    mission: {
      id: mission.id,
      slug: mission.slug,
      summary: mission.summary,
      title: mission.title,
    },
    rubricVersion: {
      id: rubricVersionIds[mission.id] ?? '',
      version: mission.rubric ? mission.rubric.version : 1,
    },
    status: fixture.status,
    submittedAt: fixture.createdAt,
  };
}

/**
 * @param {AssessmentFixture} assessment
 * @param {string} submissionId
 * @returns {Schemas['AssessmentStatusResponse']['data']}
 */
function toAssessmentStatus(assessment, submissionId) {
  return {
    createdAt: assessment.createdAt,
    id: assessment.id,
    isFinal: assessment.isFinal,
    processorConfigured: false,
    status: assessment.status,
    submissionId,
    updatedAt: assessment.updatedAt,
  };
}

/**
 * The mock API surface. Every method resolves after `mockLatencyMs`, honours
 * the caller's `AbortSignal`, and mirrors the live client's return shapes.
 *
 * @type {{
 *   getHealth: (signal?: AbortSignal) => Promise<Schemas['HealthResponse']>,
 *   getDatabaseHealth: (signal?: AbortSignal) => Promise<Schemas['DatabaseHealthResponse']>,
 *   getMissions: (signal?: AbortSignal) => Promise<Schemas['MissionSummary'][]>,
 *   getMission: (missionId: string, signal?: AbortSignal) => Promise<Schemas['MissionDetailResponse']['data']>,
 *   getProgressionPolicy: (signal?: AbortSignal) => Promise<Schemas['ProgressionPolicyResponse']['data']>,
 *   getProfile: (signal?: AbortSignal) => Promise<Schemas['Profile']>,
 *   updateProfile: (profile: Schemas['UpdateProfileRequest'], signal?: AbortSignal) => Promise<Schemas['Profile']>,
 *   getCareerGoals: (signal?: AbortSignal) => Promise<Schemas['CareerGoalsResponse']['data']>,
 *   replaceCareerGoals: (goals: Schemas['ReplaceCareerGoalsRequest'], signal?: AbortSignal) => Promise<Schemas['CareerGoalsResponse']['data']>,
 *   deleteCareerGoal: (goalId: string, signal?: AbortSignal) => Promise<{ id: string }>,
 *   getLearningPreferences: (signal?: AbortSignal) => Promise<Schemas['LearningPreferencesResponse']['data']>,
 *   updateLearningPreferences: (preferences: Schemas['LearningPreferences'], signal?: AbortSignal) => Promise<Schemas['LearningPreferencesResponse']['data']>,
 *   getProgress: (signal?: AbortSignal) => Promise<Schemas['LearningProgressResponse']['data']>,
 *   getActivity: (signal?: AbortSignal) => Promise<Schemas['DailyActivityHistoryResponse']['data']>,
 *   getAchievements: (signal?: AbortSignal) => Promise<Schemas['AchievementsResponse']['data']>,
 *   getDashboard: (signal?: AbortSignal) => Promise<Schemas['StudentDashboardResponse']['data']>,
 *   getRecommendations: (signal?: AbortSignal) => Promise<Schemas['MissionRecommendationsResponse']['data']>,
 *   createSubmission: (missionId: string, submission: Schemas['CreateSubmissionRequest'], signal?: AbortSignal) => Promise<Schemas['Submission']>,
 *   getSubmissions: (signal?: AbortSignal) => Promise<Schemas['Submission'][]>,
 *   getSubmission: (submissionId: string, signal?: AbortSignal) => Promise<Schemas['SubmissionDetailResponse']['data']>,
 *   requestAssessment: (submissionId: string, signal?: AbortSignal) => Promise<Schemas['AssessmentRequestResponse']['data']>,
 *   getAssessment: (submissionId: string, signal?: AbortSignal) => Promise<Schemas['AssessmentStatusResponse']['data']>,
 * }}
 */
export const mockSkillBridgeApi = {
  /** @param {AbortSignal} [signal] */
  getHealth: async (signal) => {
    await settle(signal);
    return clone(health);
  },

  /** @param {AbortSignal} [signal] */
  getDatabaseHealth: async (signal) => {
    await settle(signal);
    return clone(databaseHealth);
  },

  /** @param {AbortSignal} [signal] */
  getMissions: async (signal) => {
    await settle(signal);
    return missions.map(toMissionSummary);
  },

  /** @param {string} missionId @param {AbortSignal} [signal] */
  getMission: async (missionId, signal) => {
    await settle(signal);
    return clone(findMission(missionId));
  },

  /** @param {AbortSignal} [signal] */
  getProgressionPolicy: async (signal) => {
    await settle(signal);
    return clone(progressionPolicy);
  },

  /** @param {AbortSignal} [signal] */
  getProfile: async (signal) => {
    await settle(signal);
    return clone(state.profile);
  },

  /** @param {Schemas['UpdateProfileRequest']} patch @param {AbortSignal} [signal] */
  updateProfile: async (patch, signal) => {
    await settle(signal);
    state.profile = {
      ...state.profile,
      avatarUrl: patch.avatarUrl ?? null,
      bio: patch.bio ?? null,
      displayName: patch.displayName ?? state.profile.displayName,
      updatedAt: new Date().toISOString(),
    };
    return clone(state.profile);
  },

  /** @param {AbortSignal} [signal] */
  getCareerGoals: async (signal) => {
    await settle(signal);
    return clone(state.careerGoals);
  },

  /** @param {Schemas['ReplaceCareerGoalsRequest']} goals @param {AbortSignal} [signal] */
  replaceCareerGoals: async (goals, signal) => {
    await settle(signal);
    const timestamp = new Date().toISOString();

    state.careerGoals = goals.map((goal, index) => ({
      createdAt: timestamp,
      description: goal.description ?? null,
      id: nextUuid(),
      isPrimary: goal.isPrimary ?? index === 0,
      title: goal.title,
      updatedAt: timestamp,
    }));

    return clone(state.careerGoals);
  },

  /** @param {string} goalId @param {AbortSignal} [signal] */
  deleteCareerGoal: async (goalId, signal) => {
    await settle(signal);
    const exists = state.careerGoals.some((goal) => goal.id === goalId);

    if (!exists) {
      throw notFound(404, 'CAREER_GOAL_NOT_FOUND', 'That career goal no longer exists.');
    }

    state.careerGoals = state.careerGoals.filter((goal) => goal.id !== goalId);
    return { id: goalId };
  },

  /** @param {AbortSignal} [signal] */
  getLearningPreferences: async (signal) => {
    await settle(signal);
    return clone(state.learningPreferences);
  },

  /** @param {Schemas['LearningPreferences']} preferences @param {AbortSignal} [signal] */
  updateLearningPreferences: async (preferences, signal) => {
    await settle(signal);
    state.learningPreferences = {
      dailyXpGoal: preferences.dailyXpGoal,
      timezone: preferences.timezone,
      updatedAt: new Date().toISOString(),
    };
    return clone(state.learningPreferences);
  },

  /** @param {AbortSignal} [signal] */
  getProgress: async (signal) => {
    await settle(signal);
    return clone(buildProgress());
  },

  /** @param {AbortSignal} [signal] */
  getActivity: async (signal) => {
    await settle(signal);
    return clone(activity);
  },

  /** @param {AbortSignal} [signal] */
  getAchievements: async (signal) => {
    await settle(signal);
    return clone(buildAchievements());
  },

  /** @param {AbortSignal} [signal] */
  getDashboard: async (signal) => {
    await settle(signal);
    return clone(buildDashboard());
  },

  /** @param {AbortSignal} [signal] */
  getRecommendations: async (signal) => {
    await settle(signal);
    return clone(buildRecommendations());
  },

  /** @param {string} missionId @param {Schemas['CreateSubmissionRequest']} submission @param {AbortSignal} [signal] */
  createSubmission: async (missionId, submission, signal) => {
    await settle(signal);
    const mission = findMission(missionId);
    const content = submission.content.trim();

    if (!content) {
      throw notFound(422, 'VALIDATION_ERROR', 'Write your response before submitting.');
    }

    const createdAt = new Date().toISOString();
    const fixture = {
      content,
      createdAt,
      id: nextUuid(),
      missionId: mission.id,
      status: /** @type {const} */ ('submitted'),
    };

    state.submissions = [fixture, ...state.submissions];
    state.assessments[fixture.id] = {
      createdAt,
      id: nextUuid(),
      isFinal: false,
      status: 'queued',
      updatedAt: createdAt,
    };

    return toSubmission(fixture);
  },

  /** @param {AbortSignal} [signal] */
  getSubmissions: async (signal) => {
    await settle(signal);
    return state.submissions.map(toSubmission);
  },

  /** @param {string} submissionId @param {AbortSignal} [signal] */
  getSubmission: async (submissionId, signal) => {
    await settle(signal);
    return clone(buildSubmissionDetail(submissionId));
  },

  /** @param {string} submissionId @param {AbortSignal} [signal] */
  requestAssessment: async (submissionId, signal) => {
    await settle(signal);
    const submission = findSubmission(submissionId);
    const existing = state.assessments[submissionId];

    if (existing?.isFinal) {
      throw notFound(
        409,
        'ASSESSMENT_ALREADY_FINALIZED',
        'This submission already has a finalized assessment.',
      );
    }

    if (existing && existing.status !== 'failed') {
      return {
        ...toAssessmentStatus(existing, submissionId),
        message: 'Existing assessment request is already active.',
        reused: true,
      };
    }

    const timestamp = new Date().toISOString();
    const assessment = {
      createdAt: timestamp,
      id: nextUuid(),
      isFinal: false,
      status: /** @type {const} */ ('queued'),
      updatedAt: timestamp,
    };

    submission.status = 'submitted';
    state.assessments[submissionId] = assessment;

    return {
      ...toAssessmentStatus(assessment, submissionId),
      message: 'Assessment requested. Scores and feedback appear after review.',
      reused: false,
    };
  },

  /** @param {string} submissionId @param {AbortSignal} [signal] */
  getAssessment: async (submissionId, signal) => {
    await settle(signal);
    findSubmission(submissionId);
    const assessment = state.assessments[submissionId];

    if (!assessment) {
      throw notFound(404, 'ASSESSMENT_NOT_FOUND', 'No assessment has been requested yet.');
    }

    return toAssessmentStatus(assessment, submissionId);
  },
};

/** Generates a v4-shaped identifier so new mock records look like UUIDs. */
function nextUuid() {
  submissionCounter += 1;
  const tail = String(submissionCounter).padStart(12, '0');
  return `00000000-0000-4000-8000-${tail}`;
}

// Keep the prototype identity aligned with the mock auth provider's user id.
state.profile.id = account.id;
