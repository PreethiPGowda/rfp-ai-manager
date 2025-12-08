import { RfpVendorStatus } from '../common/enums/rfp';

export type RfpLineItem = {
  id?: string;
  rfpId?: string;
  description: string;
  quantity: number;
  unit?: string | null;
  requiredSpecs?: Record<string, string> | null;
}

export type CreateRfpFromTextInput = {
  title: string;
  description: string;
  createdById: string;
}

export type ParsedRfp = {
  title: string;
  budget?: number;
  currency?: string;
  deliveryDays?: number;
  paymentTerms?: string;
  warrantyTerms?: string;
  lineItems: {
    description: string;
    quantity: number;
    unit?: string;
    requiredSpecs?: Record<string, string>;
  }[];
}

export type RfpVendorInvite = {
  id: string;
  rfpId: string;
  vendorId: string;
  status: RfpVendorStatus;
  sentAt?: Date | null;
  respondedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateInvitesForRfpInput = {
  rfpId: string;
  vendorIds: string[];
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
