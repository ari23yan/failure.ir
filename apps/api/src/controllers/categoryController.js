import * as categoryService from '../services/categoryService.js';

export async function getCategories(_req, res, next) {
  try {
    const categories = await categoryService.getCategories();
    res.json({ ok: true, data: categories });
  } catch (err) {
    next(err);
  }
}

export async function getAdminCategories(_req, res, next) {
  try {
    const categories = await categoryService.getCategories({ withCounts: true });
    res.json({ ok: true, data: categories });
  } catch (err) {
    next(err);
  }
}

export async function createCategory(req, res, next) {
  try {
    const category = await categoryService.createCategory(req.body.label);
    res.status(201).json({ ok: true, data: category });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ ok: false, error: err.message });
    next(err);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const result = await categoryService.deleteCategory(req.params.key);
    if (result.missing) return res.status(404).json({ ok: false, error: 'دسته‌بندی پیدا نشد.' });
    res.json({ ok: true, data: result });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ ok: false, error: err.message });
    next(err);
  }
}
