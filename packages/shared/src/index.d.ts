export const CATEGORIES: string[];
export const CATEGORY_LABELS_FA: Record<string, string>;
export const CATEGORY_LABELS_EN: Record<string, string>;
export const FAILURE_STATUSES: string[];
export const REACTION_TYPES: string[];
export const REACTION_LABELS_FA: Record<string, string>;
export const REACTION_LABELS_EN: Record<string, string>;
export const REPORT_REASONS: string[];
export const REPORT_REASON_LABELS_FA: Record<string, string>;
export const FAILURE_CODE_PREFIX: string;
export const FAILURE_CODE_PADDING: number;
export const LIMITS: {
  TITLE_MIN: number;
  TITLE_MAX: number;
  STORY_MIN: number;
  STORY_MAX: number;
  TAGS_MAX: number;
  TAG_LENGTH_MAX: number;
  NAME_MAX: number;
  ECHO_MAX: number;
};

export function validateFailureSubmission(data: any): { valid: boolean; errors: string[] };
export function validateReport(data: any): { valid: boolean; errors: string[] };
