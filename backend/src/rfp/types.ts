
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

export interface ParsedRfp = {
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
