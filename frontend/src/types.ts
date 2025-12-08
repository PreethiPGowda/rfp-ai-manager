export type Rfp = {
  id: string;
  title: string;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type Vendor = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type Proposal = {
  id: string;
  rfpId: string;
  vendorId: string;
  rawText: string;
  totalPrice?: number | null;
  currency?: string | null;
  deliveryDays?: number | null;
  paymentTerms?: string | null;
  warrantyTerms?: string | null;
  aiSummary?: string | null;
  aiScore?: number | null;
  createdAt?: string;
  updatedAt?: string;
  vendorName?: string;
  vendorEmail?: string;
  vendorCompanyName?: string;
};

export type Invite = {
  id: string;
  rfpId: string;
  vendorId: string;
  status: string;
  sentAt?: string | null;
  respondedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  vendorName?: string;
  vendorEmail?: string;
  vendorCompanyName?: string;
};

export type RfpComparisonItem = {
  vendorId: string;
  vendorName: string;
  totalPrice: number | null;
  currency: string | null;
  deliveryDays: number | null;
  paymentTerms: string | null;
  warrantyTerms: string | null;
  aiScore: number | null;
};

export type RfpComparisonResult = {
  summary: string;
  recommendation: string;
  items: RfpComparisonItem[];
};
