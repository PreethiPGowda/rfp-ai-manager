import {
  ProposalSystemPrompt,
  ProposalBaseUserPrompt,
} from '../common/utils/constants';
import { generateJsonFromGroq } from '../common/utils/ai.client';

export type ParsedProposal = {
  totalPrice: number | null;
  currency: string | null;
  deliveryDays: number | null;
  paymentTerms: string | null;
  warrantyTerms: string | null;
  summary: string;
  score: number | null;
};

export const aiProposalService = {
  parse: async (rawText: string): Promise<ParsedProposal> => {

    const finalUserPrompt = `VENDOR PROPOSAL:\n\n${rawText}\n\n${ProposalBaseUserPrompt}`.trim();

    const raw = await generateJsonFromGroq(ProposalSystemPrompt, finalUserPrompt);

    const parsed = raw as ParsedProposal;

    if (!parsed.summary) {
      parsed.summary = rawText.slice(0, 200);
    }
    return parsed;
  },
};
