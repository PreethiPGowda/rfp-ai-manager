import { SystemPrompt, BaseUserPrompt } from '../common/utils/constants';
import { ParsedRfp } from './types';
import { generateJsonFromGroq } from '../common/utils/ai.client';

export const aiRfpService = {
  parse: async (description: string, fallbackTitle: string): Promise<ParsedRfp> => {

    const finalUserPrompt = `INPUT: ${description}\n\n${BaseUserPrompt}`.trim();

    const raw = await generateJsonFromGroq(SystemPrompt, finalUserPrompt);

    const parsed = raw as ParsedRfp;

    if (!parsed.title || parsed.title.trim().length === 0) {
      parsed.title = fallbackTitle;
    }

    if (!Array.isArray(parsed.lineItems)) {
      parsed.lineItems = [];
    }

    return parsed;
  },
};