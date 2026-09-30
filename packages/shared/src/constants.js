/**
 * Shared constants for failure.ir
 */

export const FAILURE_STATUSES = ['pending', 'approved', 'rejected', 'archived'];

export const REACTION_TYPES = ['same', 'unexpected', 'thankYou'];

export const REACTION_LABELS_FA = {
  same: 'همین حس را داشتم',
  unexpected: 'این را انتظار نداشتم',
  thankYou: 'ممنون که نوشتی',
};

export const REACTION_LABELS_EN = {
  same: 'I know this feeling',
  unexpected: "I didn't expect this",
  thankYou: 'Thank you for writing this',
};

export const REPORT_REASONS = [
  'spam',
  'harassment',
  'personal_info',
  'illegal_content',
  'hate_speech',
  'sexual_content',
  'other',
];

export const REPORT_REASON_LABELS_FA = {
  spam: 'هرزه‌گری',
  harassment: 'آزار',
  personal_info: 'اطلاعات شخصی',
  illegal_content: 'محتوای غیرقانونی',
  hate_speech: 'نفرت‌پراکنی',
  sexual_content: 'محتوای جنسی',
  other: 'دیگر',
};

export const FAILURE_CODE_PREFIX = 'FAIL';
export const FAILURE_CODE_PADDING = 6;

/**
 * Validation limits
 */
export const LIMITS = {
  TITLE_MIN: 3,
  TITLE_MAX: 120,
  STORY_MIN: 10,
  STORY_MAX: 5000,
  TAGS_MAX: 5,
  TAG_LENGTH_MAX: 30,
  NAME_MAX: 80,
  ECHO_MAX: 200,
};
