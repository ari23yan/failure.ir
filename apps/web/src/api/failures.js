
import api from './client';

export async function getFailures(params) {
  const response = await api.get('/failures', {
    params,
  });

  return response.data.data;
}

export async function getFailure(code) {
  const response = await api.get(`/failures/${code}`);

  return response.data.data;
}

export async function getRandomFailure() {
  const response = await api.get('/failures/random');

  return response.data.data;
}

export async function getNearbyFailures(code, radius = 500) {
  const response = await api.get(
    `/failures/${code}/nearby`,
    {
      params: { radius },
    }
  );

  return response.data.data;
}

export async function searchFailures(q) {
  const response = await api.get('/failures/search', {
    params: { q },
  });

  return response.data.data;
}

export async function submitFailure(data) {
  const response = await api.post('/failures', data);

  return response.data.data;
}

export async function addReaction(code, type) {
  const response = await api.post(
    `/failures/${code}/reactions`,
    { type }
  );

  return response.data.data;
}