// src/rfp/invite.service.ts

import { randomUUID } from 'crypto';
import { pool } from '../../common/utils/db/pool';
import { RfpVendorStatus } from '../../common/enums/rfp';
import {
  INSERT_RFP_VENDOR_INVITE,
  SELECT_INVITES_FOR_RFP,
  UPDATE_INVITE_STATUS_SENT,
  SELECT_RFP_FOR_EMAIL
} from '../../common/utils/queries/rfpInvite';
import { emailService } from '../../common/services/email';
import type { CreateInvitesForRfpInput } from '../types';

export const rfpInviteService = {
  createInvitesForRfp: async (input: CreateInvitesForRfpInput) => {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const createdInvites: any[] = [];

      for (const vendorId of input.vendorIds) {
        const id = randomUUID();

        const result = await client.query(INSERT_RFP_VENDOR_INVITE, [
          id,
          input.rfpId,
          vendorId,
          RfpVendorStatus.INVITED,
        ]);

        if (result.rowCount != null && result.rowCount > 0) {
          createdInvites.push(result.rows[0]);
        }
      }

      await client.query('COMMIT');

      return createdInvites;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  listInvitesForRfp: async (rfpId: string) => {
    const result = await pool.query(SELECT_INVITES_FOR_RFP, [rfpId]);
    return result.rows;
  },

  sendInvitesForRfp: async (rfpId: string) => {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const rfpResult = await client.query(SELECT_RFP_FOR_EMAIL, [rfpId]);
      if (rfpResult.rowCount === 0) {
        throw new Error('RFP not found');
      }
      const rfp = rfpResult.rows[0];

      const invitesResult = await client.query(SELECT_INVITES_FOR_RFP, [rfpId]);
      const invites = invitesResult.rows;

      for (const invite of invites) {
        if (invite.status !== RfpVendorStatus.INVITED) {
          continue;
        }

        const emailBodyText = `
                Dear ${invite.vendorName || 'Vendor'},

                You are invited to submit a proposal for the following RFP:

                Title: ${rfp.title}
                Description: ${rfp.description || ''}

                Budget: ${rfp.budget ? `${rfp.budget} ${rfp.currency || ''}` : 'Not specified'}
                Delivery by: ${rfp.deliveryBy || 'Not specified'}
                Payment terms: ${rfp.paymentTerms || 'Not specified'}
                Warranty terms: ${rfp.warrantyTerms || 'Not specified'}

                Please reply to this email with your detailed proposal, including pricing, delivery timelines, and any terms & conditions.

                Thank you,
                RFP Procurement System`.trim();

        await emailService.sendMail(
          invite.vendorEmail,
          `RFP Invitation: ${rfp.title}`,
          emailBodyText
        );

        await client.query(UPDATE_INVITE_STATUS_SENT, [invite.id]);
      }

      await client.query('COMMIT');

      return { count: invites.length };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },
};
