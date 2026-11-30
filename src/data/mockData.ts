import { ActivityLogItem, Application, Candidate, Client, DriveLogItem, JobOrder, KnockoutQuestion, Placement } from '../types';

/**
 * Clean data foundations for Recruitbyct.
 * All live application data, talent pool, clients, and job orders are queried E2E from Neon Serverless Postgres.
 */
export const INITIAL_CLIENTS: Client[] = [];
export const INITIAL_JOBS: JobOrder[] = [];
export const INITIAL_CANDIDATES: Candidate[] = [];
export const INITIAL_APPLICATIONS: Application[] = [];
export const INITIAL_PLACEMENTS: Placement[] = [];
export const INITIAL_DRIVE_LOGS: DriveLogItem[] = [];
export const INITIAL_ACTIVITY_LOGS: ActivityLogItem[] = [];
export const FORM_BATCHES: any[] = [];

export const KNOCKOUT_QUESTIONS: KnockoutQuestion[] = [
  { id: 'ko1', q: 'Are you legally able to work in Nigeria?' },
  { id: 'ko2', q: 'Can you start within 30 days of an offer?' },
  { id: 'ko3', q: 'Is the advertised pay range acceptable to you?' }
];

export {
  POPULAR_NIGERIAN_HUBS,
  NIGERIAN_STATE_CAPITALS,
  ALL_NIGERIAN_CITIES,
  getStructuredLocationOptions,
  matchesLocationFilter
} from './nigerianLocations';

import { POPULAR_NIGERIAN_HUBS } from './nigerianLocations';

export const LOCATIONS = POPULAR_NIGERIAN_HUBS;
export const CATEGORIES = ['Customer service', 'Logistics', 'Technology', 'Healthcare', 'Finance', 'Sales'];
