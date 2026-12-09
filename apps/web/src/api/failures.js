
import api from './client';

export async function getFailures(params) {
  const response = await api.get('/failures', {
    params,
  });

  return response.data.data;
}

export async function getApprovedFailures() {
  const limit = 100;
  const firstResponse = await api.get('/failures/archive', {
    params: { page: 1, limit },
  });
  const firstPage = firstResponse.data.data;
  const totalPages = Math.max(1, Number(firstPage.totalPages) || 1);
  const pages = [firstPage.failures || []];

  for (let start = 2; start <= totalPages; start += 4) {
    const pageNumbers = Array.from(
      { length: Math.min(4, totalPages - start + 1) },
      (_, index) => start + index
    );
    const responses = await Promise.all(pageNumbers.map((page) => api.get('/failures/archive', {
      params: { page, limit },
    })));
    pages.push(...responses.map((response) => response.data.data.failures || []));
  }

  return pages.flat();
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

export async function addLike(code) {
  const response = await api.post(`/failures/${encodeURIComponent(code)}/likes`);

  return response.data.data.likes;
}

export async function removeLike(code) {
  const response = await api.delete(`/failures/${encodeURIComponent(code)}/likes`);

  return response.data.data.likes;
}
