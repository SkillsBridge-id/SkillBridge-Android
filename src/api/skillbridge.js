import { apiRawRequest, apiRequest } from './client';
import { isMockMode } from '../mock/config';
import { mockSkillBridgeApi } from '../mock/skillbridge';

/** @typedef {import('./schema/generated').components['schemas']} Schemas */

/**
 * Live SkillBridge backend client. Protected routes require a Supabase access
 * token supplied through `configureApiAuth` in `./client`.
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
const liveSkillBridgeApi = {

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['HealthResponse']>} */
  getHealth: (signal) => apiRawRequest('/health', signal),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['DatabaseHealthResponse']>} */
  getDatabaseHealth: (signal) => apiRawRequest('/health/database', signal),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['MissionSummary'][]>} */
  getMissions: (signal) => apiRequest('/api/v1/missions', { signal }),

  /** @param {string} missionId @param {AbortSignal} [signal] @returns {Promise<Schemas['MissionDetailResponse']['data']>} */
  getMission: (missionId, signal) =>
    apiRequest(`/api/v1/missions/${encodeURIComponent(missionId)}`, { signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['ProgressionPolicyResponse']['data']>} */
  getProgressionPolicy: (signal) =>
    apiRequest('/api/v1/progression/policy', { signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['Profile']>} */
  getProfile: (signal) => apiRequest('/api/v1/me', { auth: true, signal }),

  /** @param {Schemas['UpdateProfileRequest']} profile @param {AbortSignal} [signal] @returns {Promise<Schemas['Profile']>} */
  updateProfile: (profile, signal) =>
    apiRequest('/api/v1/me', {
      auth: true,
      body: profile,
      method: 'PATCH',
      signal,
    }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['CareerGoalsResponse']['data']>} */
  getCareerGoals: (signal) =>
    apiRequest('/api/v1/me/career-goals', { auth: true, signal }),

  /** @param {Schemas['ReplaceCareerGoalsRequest']} goals @param {AbortSignal} [signal] @returns {Promise<Schemas['CareerGoalsResponse']['data']>} */
  replaceCareerGoals: (goals, signal) =>
    apiRequest('/api/v1/me/career-goals', {
      auth: true,
      body: goals,
      method: 'PUT',
      signal,
    }),

  /** @param {string} goalId @param {AbortSignal} [signal] @returns {Promise<{ id: string }>} */
  deleteCareerGoal: (goalId, signal) =>
    apiRequest(`/api/v1/me/career-goals/${encodeURIComponent(goalId)}`, {
      auth: true,
      method: 'DELETE',
      signal,
    }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['LearningPreferencesResponse']['data']>} */
  getLearningPreferences: (signal) =>
    apiRequest('/api/v1/me/learning-preferences', { auth: true, signal }),

  /** @param {Schemas['LearningPreferences']} preferences @param {AbortSignal} [signal] @returns {Promise<Schemas['LearningPreferencesResponse']['data']>} */
  updateLearningPreferences: (preferences, signal) =>
    apiRequest('/api/v1/me/learning-preferences', {
      auth: true,
      body: preferences,
      method: 'PUT',
      signal,
    }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['LearningProgressResponse']['data']>} */
  getProgress: (signal) =>
    apiRequest('/api/v1/me/progress', { auth: true, signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['DailyActivityHistoryResponse']['data']>} */
  getActivity: (signal) =>
    apiRequest('/api/v1/me/activity', { auth: true, signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['AchievementsResponse']['data']>} */
  getAchievements: (signal) =>
    apiRequest('/api/v1/me/achievements', { auth: true, signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['StudentDashboardResponse']['data']>} */
  getDashboard: (signal) =>
    apiRequest('/api/v1/me/dashboard', { auth: true, signal }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['MissionRecommendationsResponse']['data']>} */
  getRecommendations: (signal) =>
    apiRequest('/api/v1/me/recommendations', { auth: true, signal }),

  /** @param {string} missionId @param {Schemas['CreateSubmissionRequest']} submission @param {AbortSignal} [signal] @returns {Promise<Schemas['Submission']>} */
  createSubmission: (missionId, submission, signal) =>
    apiRequest(`/api/v1/missions/${encodeURIComponent(missionId)}/submissions`, {
      auth: true,
      body: submission,
      method: 'POST',
      signal,
    }),

  /** @param {AbortSignal} [signal] @returns {Promise<Schemas['Submission'][]>} */
  getSubmissions: (signal) =>
    apiRequest('/api/v1/me/submissions', { auth: true, signal }),

  /** @param {string} submissionId @param {AbortSignal} [signal] @returns {Promise<Schemas['SubmissionDetailResponse']['data']>} */
  getSubmission: (submissionId, signal) =>
    apiRequest(`/api/v1/submissions/${encodeURIComponent(submissionId)}`, {
      auth: true,
      signal,
    }),

  /** @param {string} submissionId @param {AbortSignal} [signal] @returns {Promise<Schemas['AssessmentRequestResponse']['data']>} */
  requestAssessment: (submissionId, signal) =>
    apiRequest(`/api/v1/submissions/${encodeURIComponent(submissionId)}/assessment`, {
      auth: true,
      method: 'POST',
      signal,
    }),

  /** @param {string} submissionId @param {AbortSignal} [signal] @returns {Promise<Schemas['AssessmentStatusResponse']['data']>} */
  getAssessment: (submissionId, signal) =>
    apiRequest(`/api/v1/submissions/${encodeURIComponent(submissionId)}/assessment`, {
      auth: true,
      signal,
    }),
};

/**
 * Single import point for every screen. In prototype mode this returns the
 * filler-backed implementation from `src/mock/skillbridge.js`; otherwise it is
 * the live backend client above.
 *
 * @type {typeof liveSkillBridgeApi}
 */
export const skillBridgeApi = isMockMode ? mockSkillBridgeApi : liveSkillBridgeApi;

