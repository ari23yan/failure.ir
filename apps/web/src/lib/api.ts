const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:3001';

export interface Failure {
  code: string;
  title: string;
  story: string;
  author: {
    isAnonymous: boolean;
    name: string | null;
  };
  category: string;
  tags: string[];
  year: number | null;
  age: number | null;
  status: string;
  position: {
    x: number;
    y: number;
    rotation: number;
    scale: number;
    layer: number;
  };
  reactions: {
    same: number;
    unexpected: number;
    thankYou: number;
  };
  unresolvedStatus: string | null;
  createdAt: string;
  approvedAt: string | null;
  updatedAt: string;
}

export interface FailureInput {
  title: string;
  story: string;
  isAnonymous: boolean;
  name?: string;
  category?: string;
  tags?: string[];
  year?: number;
  age?: number;
}

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || data.errors?.join(', ') || 'Request failed');
  }

  return data;
}

export const api = {
  // Public endpoints
  getFailuresInViewport: (x: number, y: number, width: number, height: number) =>
    fetchAPI<{ ok: boolean; data: Failure[] }>(
      `/api/failures?x=${x}&y=${y}&width=${width}&height=${height}`
    ),

  getFailure: (code: string) =>
    fetchAPI<{ ok: boolean; data: Failure }>(`/api/failures/${code}`),

  getRandomFailure: () =>
    fetchAPI<{ ok: boolean; data: Failure }>('/api/failures/random'),

  searchFailures: (query: string) =>
    fetchAPI<{ ok: boolean; data: Failure[] }>(`/api/failures/search?q=${encodeURIComponent(query)}`),

  getNearbyFailures: (code: string, radius = 500) =>
    fetchAPI<{ ok: boolean; data: Failure[] }>(`/api/failures/${code}/nearby?radius=${radius}`),

  getArchive: (page = 1, limit = 50) =>
    fetchAPI<{ ok: boolean; data: { failures: Failure[]; total: number; page: number; totalPages: number } }>(
      `/api/failures/archive?page=${page}&limit=${limit}`
    ),

  submitFailure: (input: FailureInput) =>
    fetchAPI<{ ok: boolean; data: { code: string; status: string } }>('/api/failures', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  addReaction: (code: string, type: string) =>
    fetchAPI<{ ok: boolean; data: { same: number; unexpected: number; thankYou: number } }>(
      `/api/failures/${code}/reactions`,
      {
        method: 'POST',
        body: JSON.stringify({ type }),
      }
    ),

  reportFailure: (code: string, reason: string, details?: string) =>
    fetchAPI<{ ok: boolean; data: { id: string } }>(`/api/failures/${code}/report`, {
      method: 'POST',
      body: JSON.stringify({ reason, details }),
    }),

  // Admin endpoints
  adminLogin: (username: string, password: string) =>
    fetchAPI<{ ok: boolean; data: { token: string } }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  adminGetFailures: (token: string, params?: { status?: string; category?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.category) query.set('category', params.category);
    if (params?.page) query.set('page', String(params.page));
    return fetchAPI<{ ok: boolean; data: { failures: Failure[]; total: number; page: number; totalPages: number } }>(
      `/api/admin/failures?${query}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
  },

  adminUpdateFailure: (token: string, id: string, data: Record<string, unknown>) =>
    fetchAPI<{ ok: boolean; data: Failure }>(`/api/admin/failures/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  adminDeleteFailure: (token: string, id: string) =>
    fetchAPI<{ ok: boolean }>(`/api/admin/failures/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),

  adminGetReports: (token: string, params?: { status?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.page) query.set('page', String(params.page));
    return fetchAPI<{ ok: boolean; data: { reports: any[]; total: number; page: number; totalPages: number } }>(
      `/api/admin/reports?${query}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
  },
};
