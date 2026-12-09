import api from './client.js';

export async function loginAdmin(credentials) {
  const response = await api.post('/admin/login', credentials);
  return response.data.data;
}

export async function getAdminFailures(token, params) {
  const response = await api.get('/admin/failures', {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
}

export async function updateAdminFailure(token, id, data) {
  const response = await api.patch(`/admin/failures/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
}

export async function deleteAdminFailure(token, id) {
  const response = await api.delete(`/admin/failures/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}

export async function getAdminCategories(token) {
  const response = await api.get('/admin/categories', {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data.data
}

export async function createAdminCategory(token, label) {
  const response = await api.post('/admin/categories', { label }, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data.data
}

export async function deleteAdminCategory(token, key) {
  const response = await api.delete(`/admin/categories/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}

export async function getAdminReports(token, params) {
  const response = await api.get('/admin/reports', {
    params,
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data.data
}

export async function updateAdminReport(token, id, status) {
  const response = await api.patch(`/admin/reports/${id}`, { status }, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data.data
}
