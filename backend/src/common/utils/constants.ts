export const GptModel = 'openai/gpt-oss-120b';
export const MsPerDay = 24 * 60 * 60 * 1000;

export const DemoUserEmail = 'demo@example.com';
export const DemoUserName = 'Demo User';
export const DemoUserId = '00000000-0000-0000-0000-000000000001';

export const ProposalSystemPrompt = `
You are an assistant that parses vendor proposal emails for an RFP.

You MUST output strict JSON with this shape:

{
  "totalPrice": number | null,
  "currency": string | null,
  "deliveryDays": number | null,
  "paymentTerms": string | null,
  "warrantyTerms": string | null,
  "summary": string,
  "score": number | null
}

Rules:
- totalPrice: overall total amount, if mentioned.
- currency: e.g. "USD", "INR". If not clear, null.
- deliveryDays: estimated days from now / from order.
- paymentTerms: short text like "Net 30".
- warrantyTerms: short text or null.
- summary: 2–4 line human-readable summary.
- score: 0–100 where higher is better for buyer (price + terms).
`.trim();

export const ProposalBaseUserPrompt = `
You will receive a vendor's email/proposal text.

Extract the structured fields as per the JSON shape described above.
If something is missing, set it to null.

Respond ONLY with JSON. No extra text.
`.trim();

export const RfpComparisonSystemPrompt = `
You are an assistant helping a procurement manager compare vendor proposals for a single RFP.

You MUST respond with strict JSON in this shape:

{
  "summary": string,
  "recommendation": string,
  "items": [
    {
      "vendorId": string,
      "vendorName": string,
      "totalPrice": number | null,
      "currency": string | null,
      "deliveryDays": number | null,
      "paymentTerms": string | null,
      "warrantyTerms": string | null,
      "aiScore": number | null
    }
  ]
}

Rules:
- "summary": brief overview of how many proposals and key differences.
- "recommendation": clearly say which vendor is best and why, from buyer's point of view.
- "items": one per proposal/vendor, with a short numeric score (0–100) in "aiScore" where higher is better overall.
- If a field is missing/unknown, use null.
`.trim();

export const RfpComparisonBaseUserPrompt = `
You will receive:
1) A short RFP summary
2) A list of proposals, each with vendor info and extracted fields (price, delivery, etc.)

Your job:
- Compare all proposals.
- Consider price, delivery time, and buyer-friendly terms (payment, warranty).
- Give a short summary, a clear recommendation, and per-vendor scores.
- Respond ONLY with JSON in the required shape. No extra text.
`.trim();

export const SystemPrompt = `You are a procurement assistant that converts natural-language purchase descriptions into a structured JSON RFP object.
You MUST follow this TypeScript type exactly:

type ParsedRfp = {
  title: string;
  budget?: number;
  currency?: string;
  deliveryDays?: number;
  paymentTerms?: string;
  warrantyTerms?: string;
  lineItems: {
    description: string;
    quantity: number;
    unit?: string;
    requiredSpecs?: Record<string, string>;
  }[];
};

Rules:
- Extract numeric values from the text whenever possible.
- If the text mentions a budget like "$50,000" or "50000 USD", set budget and currency accordingly.
- If the text says "within 30 days" or similar, set deliveryDays to 30.
- Payment terms like "net 30" should go into paymentTerms.
- Warranty durations like "1 year" should go into warrantyTerms.
- For line items, split out each distinct item (e.g., laptops vs monitors).
- Do NOT hallucinate items or quantities not clearly suggested by the text.
- If something is not clearly specified, omit the field instead of guessing.
`.trim();

export const BaseUserPrompt = `OUTPUT:
                    Return ONLY a valid JSON object of type ParsedRfp.
                    Do NOT include any explanation, markdown, or extra text.`;
