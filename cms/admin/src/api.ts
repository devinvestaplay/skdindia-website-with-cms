/** API client — talks to the Express backend (same origin in production,
 * proxied through the Vite dev server in development). Auth rides on the
 * httpOnly cookie, so credentials are always included. */

export type ApiError = { error: string };

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    const msg = (data as ApiError | null)?.error || `Request failed (${res.status}).`;
    const err = new Error(msg) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export type AdminUser = { id: number; email: string; name: string; role: string };
export type Enquiry = {
  id: number;
  name: string;
  phone: string;
  kind: 'project' | 'business';
  message: string;
  createdAt: string;
};

export const api = {
  enquiries: (before?: number) =>
    request<{ enquiries: Enquiry[]; nextBefore: number | null }>(
      before === undefined ? '/api/admin/enquiries' : `/api/admin/enquiries?before=${before}`,
    ),
  me: () => request<{ admin: AdminUser }>('/api/auth/me'),
  login: (email: string, password: string) =>
    request<{ admin: AdminUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),
  changePassword: (currentPassword: string, newPassword: string) =>
    request<{ ok: boolean }>('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
  counts: () =>
    request<Record<string, { total: number; published?: number }>>('/api/admin/counts'),
  list: (entity: string) => request<Record<string, unknown>[]>(`/api/admin/${entity}`),
  get: (entity: string, id: number | string) =>
    request<Record<string, unknown>>(`/api/admin/${entity}/${id}`),
  create: (entity: string, body: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/api/admin/${entity}`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  update: (entity: string, id: number | string, body: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/api/admin/${entity}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
  remove: (entity: string, id: number | string) =>
    request<{ ok: boolean }>(`/api/admin/${entity}/${id}`, { method: 'DELETE' }),
  upload: async (file: File): Promise<{ url: string }> => {
    const form = new FormData();
    form.append('image', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      credentials: 'include',
      body: form,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.error || `Upload failed (${res.status}).`);
    return data as { url: string };
  },
};
