export type OnboardingTaskCategory =
  | 'documentation'
  | 'it_setup'
  | 'hr_benefits'
  | 'orientation'
  | 'training'
  | 'probation'
  | 'other';

export interface OnboardingTask {
  id: string;
  title: string;
  completed: boolean;
  category?: OnboardingTaskCategory;
  dueDate?: string;
  completedAt?: string;
  assignedTo?: string;
  notes?: string;
}

export type MilestoneStatus = 'completed' | 'in_progress' | 'pending';

export interface OnboardingMilestone {
  id: string;
  stepNumber: number;
  title: string;
  status: MilestoneStatus;
  completedAt?: string;
  targetDate?: string;
  description?: string;
}

export type ProbationStatus = 'pending' | 'in_progress' | 'passed' | 'extended' | 'failed';

export interface OnboardingEvents {
  offerDate?: string;
  startingDate: string; // YYYY-MM-DD
  probationDays: number; // e.g. 90
  probationEndDate: string; // YYYY-MM-DD
  probationStatus: ProbationStatus;
  contractType: 'permanent' | 'contract' | 'probationary';
  contractEndDate?: string;
  noticePeriodDays: number; // e.g. 30
}

export interface PlacementOnboarding {
  tasks: OnboardingTask[];
  milestones: OnboardingMilestone[];
  events: OnboardingEvents;
  notes?: string;
  lastUpdated?: string;
}

export interface JobOnboardingTemplate {
  jobId: string;
  milestones: OnboardingMilestone[];
  tasks: OnboardingTask[];
  defaultProbationDays: number;
  defaultNoticeDays: number;
}

/**
 * Default standard 8-task checklist matching the visual spec in media_1794308227256_aafe01cd.png:
 * [x] Contract signed
 * [x] Request documents
 * [x] Enroll in insurance
 * [x] Starting date
 * [x] Welcome & Orientation
 * [x] Purchase a laptop
 * [ ] Training
 * [ ] Probation completed
 */
export const DEFAULT_ONBOARDING_TASKS: OnboardingTask[] = [
  { id: 'task-1', title: 'Contract signed', completed: true, category: 'documentation' },
  { id: 'task-2', title: 'Request documents', completed: true, category: 'documentation' },
  { id: 'task-3', title: 'Enroll in insurance', completed: true, category: 'hr_benefits' },
  { id: 'task-4', title: 'Starting date', completed: true, category: 'orientation' },
  { id: 'task-5', title: 'Welcome & Orientation', completed: true, category: 'orientation' },
  { id: 'task-6', title: 'Purchase a laptop', completed: true, category: 'it_setup' },
  { id: 'task-7', title: 'Training', completed: false, category: 'training' },
  { id: 'task-8', title: 'Probation completed', completed: false, category: 'probation' }
];

/**
 * Default standard 5-step milestone stepper matching media_1794308227256_aafe01cd.png:
 * 1. Contract signed (completed)
 * 2. First day (completed)
 * 3. Welcome & Orientation (completed)
 * 4. Training (in_progress)
 * 5. Notice period (pending)
 */
export const DEFAULT_ONBOARDING_MILESTONES: OnboardingMilestone[] = [
  { id: 'ms-1', stepNumber: 1, title: 'Contract signed', status: 'completed' },
  { id: 'ms-2', stepNumber: 2, title: 'First day', status: 'completed' },
  { id: 'ms-3', stepNumber: 3, title: 'Welcome & Orientation', status: 'completed' },
  { id: 'ms-4', stepNumber: 4, title: 'Training', status: 'in_progress' },
  { id: 'ms-5', stepNumber: 5, title: 'Notice period', status: 'pending' }
];

export function createDefaultOnboarding(startingDate?: string, probationDays: number = 90): PlacementOnboarding {
  const start = startingDate || new Date().toISOString().split('T')[0];
  const startDateObj = new Date(start);
  const probEndObj = new Date(startDateObj);
  probEndObj.setDate(probEndObj.getDate() + probationDays);
  const probEndDate = probEndObj.toISOString().split('T')[0];

  return {
    tasks: JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_TASKS)),
    milestones: JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_MILESTONES)),
    events: {
      offerDate: new Date(startDateObj.getTime() - 14 * 86400000).toISOString().split('T')[0],
      startingDate: start,
      probationDays,
      probationEndDate: probEndDate,
      probationStatus: 'in_progress',
      contractType: 'permanent',
      noticePeriodDays: 30
    },
    lastUpdated: new Date().toISOString()
  };
}
