import { randomBytes } from 'node:crypto';
import { CATEGORIES, CATEGORY_LABELS_FA } from '@failure-ir/shared';
import Category from '../models/Category.js';
import Failure from '../models/Failure.js';

export async function getCategories({ withCounts = false } = {}) {
  const savedCategories = await Category.find().sort({ label: 1 }).lean();
  const categories = [
    ...CATEGORIES.map((key) => ({ key, label: CATEGORY_LABELS_FA[key] || key, isSystem: true })),
    ...savedCategories,
  ];
  if (!withCounts) return categories;

  const counts = await Failure.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
  ]);
  const countByCategory = new Map(counts.map(({ _id, count }) => [_id, count]));
  return categories.map((category) => ({
    ...category,
    failureCount: countByCategory.get(category.key) || 0,
  }));
}

export async function createCategory(label) {
  const cleanLabel = typeof label === 'string' ? label.trim() : '';
  if (cleanLabel.length < 2 || cleanLabel.length > 40) {
    const error = new Error('نام دسته‌بندی باید بین ۲ تا ۴۰ حرف باشد.');
    error.status = 400;
    throw error;
  }

  const normalizedLabel = cleanLabel.toLocaleLowerCase('fa-IR');
  const categories = await getCategories();
  const duplicate = categories.some((category) => category.label.trim().toLocaleLowerCase('fa-IR') === normalizedLabel);
  if (duplicate) {
    const error = new Error('این دسته‌بندی از قبل وجود دارد.');
    error.status = 409;
    throw error;
  }

  const category = await Category.create({
    key: `custom-${randomBytes(5).toString('hex')}`,
    label: cleanLabel,
  });
  return category.toObject();
}

export async function deleteCategory(key) {
  const category = await Category.findOne({ key, isSystem: false });
  if (!category) return { missing: true };

  await Failure.updateMany({ category: key }, { $set: { category: 'other' } });
  await Category.deleteOne({ _id: category._id });
  return { deleted: true };
}
