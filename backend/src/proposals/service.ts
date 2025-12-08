import { randomUUID } from 'crypto';
import { pool } from '../common/utils/db/pool';
import { aiProposalService } from './ai.service';
import { INSERT_PROPOSAL, SELECT_PROPOSALS_BY_RFP } from '../common/utils/queries/proposals';
import type { Proposal, CreateProposalFromTextInput } from './types';

export const proposalService = {
  createFromText: async (input: CreateProposalFromTextInput): Promise<Proposal> => {

    const parsed = await aiProposalService.parse(input.rawText);

    const id = randomUUID();

    const result = await pool.query(INSERT_PROPOSAL, [
      id,
      input.rfpId,
      input.vendorId,
      input.rawText,
      parsed.totalPrice,
      parsed.currency,
      parsed.deliveryDays,
      parsed.paymentTerms,
      parsed.warrantyTerms,
      parsed.summary,
      parsed.score,
    ]);

    return result.rows[0] as Proposal;
  },

  listByRfp: async (rfpId: string) => {
    const result = await pool.query(SELECT_PROPOSALS_BY_RFP, [rfpId]);
    return result.rows;
  },
};
