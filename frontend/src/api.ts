import type {
  Rfp,
  Vendor,
  Proposal,
  Invite,
  RfpComparisonResult,
} from './types';

const API_BASE = 'http://localhost:4000/api/v1';

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
    } catch {}
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export const api = {
  listRfps: () => request<Rfp[]>('/rfps'),

  createRfpFromText: (input: { title?: string; description: string }) =>
    request<Rfp>('/rfps/from-text', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  getRfp: (id: string) => request<Rfp>(`/rfps/${id}`),

  listVendors: () => request<Vendor[]>('/vendors'),

  createVendor: (input: {
    name: string;
    email: string;
    phone?: string;
    companyName?: string;
    notes?: string;
  }) =>
    request<Vendor>('/vendors', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  listInvitesForRfp: (rfpId: string) =>
    request<Invite[]>(`/rfps/${rfpId}/invites`),

  createInvitesForRfp: (rfpId: string, vendorIds: string[]) =>
    request<Invite[]>(`/rfps/${rfpId}/invites`, {
      method: 'POST',
      body: JSON.stringify({ vendorIds }),
    }),

  sendInvitesForRfp: (rfpId: string) =>
    request<{ message: string; count: number }>(
      `/rfps/${rfpId}/send-invites`,
      { method: 'POST' }
    ),

  createProposalFromText: (input: {
    rfpId: string;
    vendorId: string;
    rawText: string;
  }) =>
    request<Proposal>('/proposals/from-text', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  listProposalsForRfp: (rfpId: string) =>
    request<Proposal[]>(`/proposals/by-rfp/${rfpId}`),

  compareRfp: (rfpId: string) =>
    request<RfpComparisonResult>(`/rfps/${rfpId}/compare`),
};
