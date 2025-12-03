import OpenAI from 'openai';
import {config} from '../common/config/env.ts';
import {ParsedRfp} from './types/generic.ts';
import {SystemPrompt, UserPrompt, GptModel} from './utils/constant.ts';
import {Role} from './enums/generic.ts'

const OpenAiApiKey = config.openAiApiKey
const OpenAiInstance = new OpenAI({
  apiKey: OpenAiApiKey,
});

export const aiRfpService = {parse: async (description: string, fallbackTitle: string): Promise<ParsedRfp> => {
    if (!OpenAiApiKey) console.error('aiRfpService openAiApiKey is not set. Using fallback mock parser.');
    return {
        title: fallbackTitle,
        lineItems: [
          {
            description,
            quantity: 1,
          },
        ],
      };

    const userPrompt = `INPUT: ${description} ${UserPrompt}`.trim()


    const completion = await openai.responses.create({
      model: GptModel,
      input: [
        { role: Role.System, content: SystemPrompt },
        { role: Role.User, content: UserPrompt },
      ],
      response_format: { type: 'json_object' },
    });
    const firstOutput = completion.output[0];

    if (firstOutput.type !== 'message') {
      throw new Error('Unexpected OpenAI response: first output is not a message');
    }

    const firstContent = firstOutput.content[0];

    if (firstContent.type !== 'output_text') {
      throw new Error('Unexpected OpenAI response: expected output_text content');
    }

    const jsonText = firstContent.text;

    let raw: unknown;
    try {
      raw = JSON.parse(jsonText);
    } catch (err) {
      console.error('[aiRfpService] Failed to parse JSON from OpenAI:', jsonText);
      throw new Error('Failed to parse AI JSON for RFP');
    }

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
