import { randomUUID } from 'crypto';
import { pool } from '../common/utils/db/pool';
import { aiRfpService } from './ai.service';
import { type CreateRfpFromTextInput } from './types';
import { MsPerDay, DemoUserEmail, DemoUserName } from '../common/utils/constants';
import { RfpStatus } from '../common/enums/rfp';
import {
  INSERT_RFP,
  INSERT_RFP_LINE_ITEM,
  SELECT_RFP_BY_ID,
  SELECT_RFP_LINE_ITEMS_BY_RFP_ID,
  SELECT_RFPS_LIST,
} from '../common/utils/queries/rfp';
import {SELECT_USER_BY_ID, INSERT_USER} from '../common/utils/queries/user';

export const rfpService = {
  createFromText: async (input: CreateRfpFromTextInput) => {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const userResult = await client.query(SELECT_USER_BY_ID, [input.createdById]);

      if (userResult.rowCount === 0) {
        await client.query(INSERT_USER, [
          input.createdById,
          DemoUserEmail,
          DemoUserName,
        ]);
      }

      const parsed = await aiRfpService.parse(
        input.description,
        input.title,
      );

      const rfpId = randomUUID();

      let deliveryBy: Date | null = null;
      if (parsed.deliveryDays !== undefined) {
        deliveryBy = new Date(Date.now() + parsed.deliveryDays * MsPerDay);
      }

      await client.query(INSERT_RFP, [
        rfpId,
        parsed.title || input.title,
        input.description,
        parsed.budget ?? null,
        parsed.currency ?? null,
        deliveryBy,
        parsed.paymentTerms ?? null,
        parsed.warrantyTerms ?? null,
    RfpStatus.DRAFT,
        input.createdById,
      ]);

      for (const li of parsed.lineItems) {
        const lineId = randomUUID();

        await client.query(INSERT_RFP_LINE_ITEM, [
          lineId,
          rfpId,
          li.description,
          li.quantity,
          li.unit ?? null,
          li.requiredSpecs ? JSON.stringify(li.requiredSpecs) : null,
        ]);
      }

      await client.query('COMMIT');

      const rfpResult = await client.query(SELECT_RFP_BY_ID, [rfpId]);
      const lineItemsResult = await client.query(SELECT_RFP_LINE_ITEMS_BY_RFP_ID, [rfpId]);

      const rfp = rfpResult.rows[0];
      rfp.lineItems = lineItemsResult.rows;

      return rfp;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  listRfps: async () => {
    const result = await pool.query(SELECT_RFPS_LIST);
    return result.rows;
  },

  getRfpById: async (id: string) => {
    const rfpResult = await pool.query(SELECT_RFP_BY_ID, [id]);

    if (rfpResult.rowCount === 0) {
      return null;
    }

    const lineItemsResult = await pool.query(SELECT_RFP_LINE_ITEMS_BY_RFP_ID, [id]);

    const rfp = rfpResult.rows[0];
    rfp.lineItems = lineItemsResult.rows;

    return rfp;
  },
};
