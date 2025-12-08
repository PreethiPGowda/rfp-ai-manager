import { randomUUID } from 'crypto';
import { pool } from '../common/utils/db/pool';
import {
  INSERT_VENDOR,
  SELECT_ALL_VENDORS,
  SELECT_VENDOR_BY_ID,
  UPDATE_VENDOR_BY_ID,
  DELETE_VENDOR_BY_ID,
} from '../common/utils/queries/vendor';
import type { Vendor, CreateVendorInput, UpdateVendorInput } from './types';

export const vendorService = {
  createVendor: async (input: CreateVendorInput): Promise<Vendor> => {
    const id = randomUUID();

    const result = await pool.query(INSERT_VENDOR, [
      id,
      input.name,
      input.email,
      input.phone ?? null,
      input.companyName ?? null,
      input.notes ?? null,
    ]);

    return result.rows[0] as Vendor;
  },

  listVendors: async (): Promise<Vendor[]> => {
    const result = await pool.query(SELECT_ALL_VENDORS);
    return result.rows as Vendor[];
  },

  getVendorById: async (id: string): Promise<Vendor | null> => {
    const result = await pool.query(SELECT_VENDOR_BY_ID, [id]);
    if (result.rowCount === 0) {
      return null;
    }
    return result.rows[0] as Vendor;
  },

  updateVendor: async (
    id: string,
    input: UpdateVendorInput
  ): Promise<Vendor | null> => {
    const result = await pool.query(UPDATE_VENDOR_BY_ID, [
      id,
      input.name ?? null,
      input.email ?? null,
      input.phone ?? null,
      input.companyName ?? null,
      input.notes ?? null,
    ]);

    if (result.rowCount === 0) {
      return null;
    }

    return result.rows[0] as Vendor;
  },

  deleteVendor: async (id: string): Promise<boolean> => {
    const result = await pool.query(DELETE_VENDOR_BY_ID, [id]);
    return (result.rowCount ?? 0) > 0;
  },
};