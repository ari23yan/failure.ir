/**
 * Shared validation schemas and helpers.
 */

import { LIMITS } from './constants.js';

/**
 * Validate a failure submission.
 * Returns { valid: boolean, errors: string[] }
 */
export function validateFailureSubmission(data) {
  const errors = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('عنوان الزامی است');
  } else {
    const title = data.title.trim();
    if (title.length < LIMITS.TITLE_MIN) {
      errors.push(`عنوان باید حداقل ${LIMITS.TITLE_MIN} حرف باشد`);
    }
    if (title.length > LIMITS.TITLE_MAX) {
      errors.push(`عنوان باید حداکثر ${LIMITS.TITLE_MAX} حرف باشد`);
    }
  }

  if (!data.story || typeof data.story !== 'string') {
    errors.push('داستان الزامی است');
  } else {
    const story = data.story.trim();
    if (story.length < LIMITS.STORY_MIN) {
      errors.push(`داستان باید حداقل ${LIMITS.STORY_MIN} حرف باشد`);
    }
    if (story.length > LIMITS.STORY_MAX) {
      errors.push(`داستان باید حداکثر ${LIMITS.STORY_MAX} حرف باشد`);
    }
  }

  if (data.name !== undefined && data.name !== null && data.name !== '') {
    if (typeof data.name !== 'string') {
      errors.push('نام باید متن باشد');
    } else if (data.name.trim().length > LIMITS.NAME_MAX) {
      errors.push(`نام باید حداکثر ${LIMITS.NAME_MAX} حرف باشد`);
    }
  }

  if (data.tags !== undefined && data.tags !== null) {
    if (!Array.isArray(data.tags)) {
      errors.push('برچسب‌ها باید آرایه باشند');
    } else {
      if (data.tags.length > LIMITS.TAGS_MAX) {
        errors.push(`حداکثر ${LIMITS.TAGS_MAX} برچسب مجاز است`);
      }
      for (const tag of data.tags) {
        if (typeof tag !== 'string' || tag.trim().length === 0) {
          errors.push('هر برچسب باید متن غیرخالی باشد');
          break;
        }
        if (tag.trim().length > LIMITS.TAG_LENGTH_MAX) {
          errors.push(`هر برچسب باید حداکثر ${LIMITS.TAG_LENGTH_MAX} حرف باشد`);
          break;
        }
      }
    }
  }

  if (data.year !== undefined && data.year !== null && data.year !== '') {
    const year = Number(data.year);
    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
      errors.push('سال باید عدد صحیح بین ۱۹۰۰ تا ۲۱۰۰ باشد');
    }
  }

  if (data.age !== undefined && data.age !== null && data.age !== '') {
    const age = Number(data.age);
    if (!Number.isInteger(age) || age < 1 || age > 120) {
      errors.push('سن باید عدد صحیح بین ۱ تا ۱۲۰ باشد');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validate a report submission.
 */
export function validateReport(data) {
  const errors = [];

  if (!data.reason || typeof data.reason !== 'string') {
    errors.push('دلیل گزارش الزامی است');
  }

  if (data.details !== undefined && data.details !== null) {
    if (typeof data.details !== 'string') {
      errors.push('توضیحات باید متن باشد');
    } else if (data.details.length > 500) {
      errors.push('توضیحات باید حداکثر ۵۰۰ حرف باشد');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
