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

  createdAt: Date;
  updatedAt: Date;
};

export type CreateProposalFromTextInput = {
  rfpId: string;
  vendorId: string;
  rawText: string;
};
