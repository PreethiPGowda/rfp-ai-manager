import Groq from 'groq-sdk';
import { config } from '../config/env';
import { GptModel } from './constants';
import { Role } from '../enums/generic';

const GroqApiKey = config.gorqAiApiKey ?? process.env.GORQAI_API_KEY;

export const GroqClient = new Groq({
  apiKey: GroqApiKey,
});

export const generateJsonFromGroq = async(systemContent: string, userContent: string) => {
    if (!GroqApiKey) {
        throw new Error('GROQ_API_KEY is not set.');
    }

    const completion = await GroqClient.chat.completions.create({
        model: GptModel, 
        messages: [
        {
            role: Role.System,
            content: systemContent,
        },
        {
            role: Role.User,
            content: userContent,
        },
        ],
        temperature: 0.2,
    });
    const message = completion.choices[0]?.message;

    if (!message || message.content == null) {
        throw new Error('Unexpected OpenAI response: missing message content');
    }

    const text = typeof message.content === 'string'? message.content: '';

    try {
        return JSON.parse(text);
    } catch (err) {
        console.error('Invalid JSON returned by AI:', text);
        throw new Error('Failed to parse AI comparison JSON');
    }
}