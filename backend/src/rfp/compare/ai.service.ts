import {
  RfpComparisonSystemPrompt,
  RfpComparisonBaseUserPrompt,
} from '../../common/utils/constants';
import { rfpService } from '../service';
import { proposalService } from '../../proposals/service';
import { RfpComparisonResult } from '../types';
import { generateJsonFromGroq } from '../../common/utils/ai.client';

export const rfpComparisonService = async (rfpId: string): Promise<RfpComparisonResult> => {
    const rfp = await rfpService.getRfpById(rfpId);
    if (!rfp) {
      throw new Error('RFP not found');
    }

    const proposals = await proposalService.listByRfp(rfpId);

    if (!proposals || proposals.length === 0) {
      return {
        summary: 'No proposals have been submitted for this RFP yet.',
        recommendation: 'No recommendation possible because there are no proposals.',
        items: [],
      };
    }

    const rfpSummary = `
            RFP:
            - Title: ${rfp.title}
            - Description: ${rfp.description ?? ''}
            - Budget: ${rfp.budget ?? 'N/A'} ${rfp.currency ?? ''}
            - Delivery by: ${rfp.deliveryBy ?? 'N/A'}
            - Payment terms: ${rfp.paymentTerms ?? 'N/A'}
            - Warranty terms: ${rfp.warrantyTerms ?? 'N/A'}`.trim();

    const proposalsText = proposals
      .map((p: any, idx: number) => {
        return `
            Proposal #${idx + 1}:
            - vendorId: ${p.vendorId}
            - vendorName: ${p.vendorName ?? 'Unknown'}
            - totalPrice: ${p.totalPrice ?? 'null'}
            - currency: ${p.currency ?? 'null'}
            - deliveryDays: ${p.deliveryDays ?? 'null'}
            - paymentTerms: ${p.paymentTerms ?? 'null'}
            - warrantyTerms: ${p.warrantyTerms ?? 'null'}
            - aiScore (existing): ${p.aiScore ?? 'null'}
            - aiSummary: ${p.aiSummary ?? ''}`.trim();
      }).join('\n\n');

    const finalUserPrompt = `${RfpComparisonBaseUserPrompt}${rfpSummary}${proposalsText}`.trim();

    const raw = await generateJsonFromGroq(RfpComparisonSystemPrompt, finalUserPrompt);
    
    const parsed = raw as RfpComparisonResult;

    if (!parsed.summary) {
      parsed.summary = `Comparison result for ${proposals.length} proposals.`;
    }
    if (!parsed.recommendation) {
      parsed.recommendation = 'No clear recommendation was provided by the AI.';
    }
    if (!Array.isArray(parsed.items)) {
      parsed.items = [];
    }

    return parsed;
}
