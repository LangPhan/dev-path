export type TrackId =
  | 'react-nextjs'
  | 'spring-boot'
  | 'sql'
  | 'cicd'
  | 'aws'
  | 'system-design';

export type LessonLevel = 'Cơ bản' | 'Trung cấp' | 'Nâng cao';

export type ConfidenceLevel = 'review' | 'understood' | 'mastered';

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ComparisonTableData {
  headers: string[];
  rows: string[][];
}

export interface CodePairData {
  leftTitle: string;
  leftCode: string;
  leftNote: string;
  rightTitle: string;
  rightCode: string;
  rightNote: string;
  language: string;
}

export interface StepItem {
  id: string;
  label: string;
  token?: string;
  positionHint?: string;
  detail: string;
  metric?: string;
}

export interface TimelineBarSegment {
  label: string;
  ms: number;
  colorClass: string;
}

export interface TimelineRow {
  name: string;
  subtitle: string;
  totalLabel: string;
  beforeCodeLabel: string;
  segments: TimelineBarSegment[];
}

export type DiagramSpec =
  | {
      kind: 'timeline-compare';
      title: string;
      caption: string;
      rows: TimelineRow[];
    }
  | {
      kind: 'url-anatomy';
      title: string;
      parts: {
        id: string;
        text: string;
        label: string;
        positionHint: string;
        detail: string;
        accentClass: string;
      }[];
    }
  | {
      kind: 'pipeline-stepper';
      title: string;
      caption: string;
      steps: StepItem[];
    };

export type LabType =
  | 'main-thread-lab'
  | 'layout-thrashing-lab'
  | 'react-rerender-lab'
  | 'react-state-lab'
  | 'nextjs-rsc-lab'
  | 'spring-lifecycle-lab'
  | 'sql-explain-lab'
  | 'sql-query-engine-lab'
  | 'cicd-pipeline-lab'
  | 'aws-topology-lab'
  | 'aws-networking-lab'
  | 'system-design-lab'
  | 'sd-resilience-lab';

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
}

export interface LessonVideoChapter {
  timeLabel: string;
  startSeconds: number;
  title: string;
  summary: string;
}

export interface LessonVideoSource {
  youtubeId: string;
  url: string;
  title: string;
  author: string;
  durationLabel: string;
  defaultStartSeconds?: number;
  chapters: LessonVideoChapter[];
}

export interface LessonSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
  table?: ComparisonTableData;
  codeBlock?: {
    title: string;
    language: string;
    code: string;
  };
  codePair?: CodePairData;
  diagram?: DiagramSpec;
  quiz?: {
    title: string;
    questions: QuizQuestion[];
  };
  lab?: {
    type: LabType;
    title: string;
    description: string;
  };
}

export interface Lesson {
  id: string;
  trackId: TrackId;
  moduleId: string;
  title: string;
  sidebarTitle: string;
  subtitle: string;
  durationMinutes: number;
  level: LessonLevel;
  keyTakeaway: string;
  videoSource?: LessonVideoSource;
  sections: LessonSection[];
  finalQuiz: {
    title: string;
    intro: string;
    questions: QuizQuestion[];
  };
  flashcards: FlashcardItem[];
  nextSteps: string[];
}

export interface CourseModule {
  id: string;
  title: string;
  lessonIds: string[];
}

export interface LearningTrack {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  phase: number;
  estimatedWeeks: number;
  accentHex: string;
  modules: CourseModule[];
}

export interface CustomMilestone {
  id: string;
  trackId: TrackId;
  title: string;
  targetWeek: string;
  completed: boolean;
  createdAt: string;
}

export interface LessonProgressEntry {
  completed: boolean;
  completedAt?: string;
  confidence?: ConfidenceLevel;
  note?: string;
  quizScores: Record<string, { correct: number; total: number }>;
}

export type AppViewMode = 'lesson' | 'capstone' | 'roadmap';

export interface CapstoneAdrOption {
  id: 'A' | 'B' | 'C';
  title: string;
  archetype: 'Cách Junior / Ngây thơ' | 'Over-engineered (Quá đà)' | 'Chuẩn Senior Thực chiến';
  isRecommended: boolean;
  summary: string;
  whyChooseOrReject: string;
  productionImpact: {
    latency: string;
    reliability: string;
    maintainability: string;
  };
}

export interface CapstoneImplementationStep {
  id: string;
  stepNumber: string;
  title: string;
  whyThisWay: string;
  whyNotThatWay: string;
  juniorPitfallCode: string;
  seniorProductionCode: string;
  filePath: string;
  language: string;
  productionLesson: string;
}

export interface CapstoneDodItem {
  id: string;
  label: string;
  artifact: string;
}

export interface CapstoneStage {
  id: string;
  stageNumber: number;
  shortTitle: string;
  title: string;
  roleBadge: string;
  durationEstimate: string;
  scenarioContext: string;
  businessRequirements: string[];
  nonFunctionalTargets: {
    metric: string;
    target: string;
    reason: string;
  }[];
  adrQuestion: string;
  adrOptions: CapstoneAdrOption[];
  steps: CapstoneImplementationStep[];
  prReviewChallenge: QuizQuestion;
  dodChecklist: CapstoneDodItem[];
}

export interface StudyProgressState {
  version: 1;
  lessons: Record<string, LessonProgressEntry>;
  customMilestones: CustomMilestone[];
  studyDates: string[]; // YYYY-MM-DD
  activeTrackId: TrackId;
  activeLessonId: string;
  weeklyGoalLessons: number;
  capstoneCompletedDodIds?: string[];
  capstoneAdrSelections?: Record<string, 'A' | 'B' | 'C'>;
  capstoneReviewPassedStages?: string[];
}
