"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRfpService = void 0;
const openai_1 = __importDefault(require("openai"));
const env_1 = require("../common/config/env");
const constants_1 = require("../common/utils/constants");
const generic_js_1 = require("../common/enums/generic.js");
const OpenAiApiKey = env_1.config.openAiApiKey;
const OpenAiInstance = new openai_1.default({
    apiKey: OpenAiApiKey,
});
exports.aiRfpService = {
    parse: async (description, fallbackTitle) => {
        if (!OpenAiApiKey) {
            console.error('aiRfpService: OPENAI_API_KEY is not set. Using fallback mock parser.');
            return {
                title: fallbackTitle,
                lineItems: [
                    {
                        description,
                        quantity: 1,
                    },
                ],
            };
        }
        const finalUserPrompt = `INPUT:${description}${constants_1.UserPrompt}`.trim();
        const completion = await OpenAiInstance.responses.create({
            model: constants_1.GptModel,
            input: [
                { role: generic_js_1.Role.System, content: constants_1.SystemPrompt },
                { role: generic_js_1.Role.User, content: finalUserPrompt },
            ],
        });
        const firstOutput = completion.output[0];
        if (firstOutput.type !== 'message') {
            throw new Error('Unexpected OpenAI response: output is not a message');
        }
        const firstContent = firstOutput.content[0];
        if (firstContent.type !== 'output_text') {
            throw new Error('Unexpected OpenAI response: expected output_text content');
        }
        const jsonText = firstContent.text;
        let raw;
        try {
            raw = JSON.parse(jsonText);
        }
        catch (err) {
            console.error('aiRfpService: Invalid JSON returned by OpenAI:', jsonText);
            throw new Error('Failed to parse AI response for RFP');
        }
        const parsed = raw;
        if (!parsed.title || parsed.title.trim().length === 0) {
            parsed.title = fallbackTitle;
        }
        if (!Array.isArray(parsed.lineItems)) {
            parsed.lineItems = [];
        }
        return parsed;
    },
};
