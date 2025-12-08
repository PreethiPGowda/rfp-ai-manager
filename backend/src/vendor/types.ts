export type Vendor = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateVendorInput = {
  name: string;
  email: string;
  phone?: string;
  companyName?: string;
  notes?: string;
};

export type UpdateVendorInput = {
  name?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  notes?: string;
};
