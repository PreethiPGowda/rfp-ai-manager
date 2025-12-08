# RFP AI Manager
An AI-powered system for automating RFP creation, vendor invitations, proposal handling, and vendor evaluation.

---

# 1. Project Setup

## 1.1 Prerequisites
Ensure the following are installed:

- **Node.js** v18+
- **npm** or **yarn**
- **PostgreSQL** v14+
- **AI Provider API Key** (Groq/OpenAI)
- **SMTP Email Credentials**

Create a `.env` file:

```env
DATABASE_URL=postgresql://user@localhost:5432/rfp_ai_db
PORT=4000
NODE_ENV=development

GORQAI_API_KEY=gsk_example

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=user@gmail.com
SMTP_PASSWORD=examplepassword
EMAIL_FROM="RFP System <no-reply@example.com>"
```

## 1.2 Installing Dependencies
Backend

```cd backend
npm install
npm run migrate
npm run dev
```

Frontend

```cd frontend
npm install
npm run dev
```

## 1.3 Configuring Email Sending

This project uses SMTP via Nodemailer.

Steps:

- Add SMTP credentials in .env

- Gmail requires an App Password

- SendGrid/SES require API credentials

- Email sending is triggered via: POST /api/v1/rfps/:id/send-invites

## 1.4 Running the Project Locally

Start PostgreSQL

Configure .env

Run backend: npm run dev

Optionally seed vendors/RFPs

Test using Postman

## 1.5 Seed Data Example

```
INSERT INTO vendors(id, name, email) VALUES
('v1', 'Vendor A', 'vendorA@example.com
'),
('v2', 'Vendor B', 'vendorB@example.com
');
```

# 2. Tech Stack
Backend

- Node.js

- TypeScript

- Express.js

- PostgreSQL (pg)

- Nodemailer

- Groq / OpenAI LLM APIs

Frontend

- React + Vite (optional)

- Key Libraries

- pg

- uuid

- zod (if used)

- nodemailer

- express

# 3. API Documentation

## 3.1 Create RFP (AI-Generated)

POST /api/v1/rfps/from-text

Request Body:
{
"title": "Laptops Purchase",
"description": "Need laptops, budget 50k USD"
}

Success Response:
{
"id": "uuid",
"title": "Laptops Purchase"
}

## 3.2 Create Vendor Invites

POST /api/v1/rfps/:id/invites

Request Body:
{
"vendorIds": ["v1", "v2"]
}

Success Response:
[
{
"id": "uuid",
"vendorId": "v1",
"status": "INVITED"
}
]

## 3.3 Send Invitations

POST /api/v1/rfps/:id/send-invites

Success:
{ "count": 2 }

Error:
{ "error": "RFP not found" }

## 3.4 List Invitations

GET /api/v1/rfps/:id/invites

Returns all vendor invites for the specified RFP.

# 4. Decisions & Assumptions

## 4.1 Key Design Decisions

PostgreSQL chosen for relational workflows

Separate tables for RFPs, vendors, and invite statuses

AI converts unstructured text into structured JSON

Email sending built into transactional workflow

Clean controller → service → DB architecture

## 4.2 Assumptions

Vendor emails already exist in DB

AI response is validated before use

Proposal submission happens via email

Budget/currency/delivery formats may vary

No attachment support yet

Email template is simple and customizable

# 5. AI Tools Usage

## 5.1 Tools Used

- VS Code

- GitHub 

- Copilot

- ChatGPT

- Groq API

## 5.2 How AI Helped

Generated Express boilerplate

Improved SQL structure

Helped debug TypeScript errors

Designed RFP parsing logic

Created email flow templates

Improved error handling

## 5.3 Notable Prompt Styles

“Convert this unstructured procurement text into clean JSON fields.”

“Give me DB schema for RFP + vendor invites.”

“Fix TypeScript router error: handler must be a function.”

“Improve transactional logic for invitations.”

## 5.4 Key Learnings

System prompts ensure consistent JSON

Cross-model testing improves reliability

AI-assisted debugging accelerates development

Always validate AI output before DB operations

AI accelerates architecture and coding

# 6. Additional Notes (Limitations & Next Steps)

## 6.1 Known Limitations

No authentication/authorization yet

- Any user who can hit the API can create RFPs and send invites.

- In a real system, we’d need org-level users, roles, and access control.

Email delivery is basic

- Uses a simple text template.

- No tracking of opens, bounces, or delivery failures.

- No retry mechanism or queue (e.g., if SMTP is down, the request just fails).

AI parsing is “best effort”

- Relies on the LLM to return well-structured JSON.

- If the input text is very messy or incomplete, the extracted fields may be wrong or partial.

- Currently no confidence scores or human review step.

No UI for vendors

- Vendors respond via email only.

- There is no vendor portal to submit proposals, ask questions, or track status.

Limited RFP lifecycle

- Basic states (e.g., created, invites sent) are covered.

- No full workflow like draft → published → closed → awarded → archived.

No advanced evaluation / scoring yet

- Proposals are not auto-scored or ranked.

- No weighted criteria (price vs delivery time vs quality, etc.).

Minimal validation & error handling at the edges

- Core flows are handled, but some edge cases (e.g., duplicate vendors, invalid emails, partial AI output) can be hardened further.

 ## 6.2 What I Would Do Next

Add authentication and multi-tenant support

- Secure the APIs with JWT/Auth0.

- Support multiple companies, each with isolated RFPs and vendors.

Build a vendor portal, Simple frontend where vendors can:

- View invited RFPs

- Submit proposals via forms

- Upload supporting documents

- Track status

Improve AI parsing robustness

- Add stricter JSON validation and fallback logic.

- Use system prompts + schemas to enforce structure.

- Store the raw text and parsed version for audit and comparison.

AI-assisted proposal evaluation

- Summarize proposals side by side.

- Highlight key differences (price, delivery, warranty, risks).

- Suggest a ranking based on configurable weights.

Better email & notification layer

- Add a queue (e.g., BullMQ, SQS) for sending emails asynchronously.

- Store email logs and statuses.

- Add reminders/automatic follow-ups for vendors who haven’t replied.

Richer RFP data model

- Line items (each item with quantity, specs, target price).

- Attachments (S3 or similar).

- Deadlines, evaluation criteria, and internal notes.

Production-readiness improvements

- Add logging and structured error tracking.

- Add tests (unit + integration) for main flows.

- Add migrations and versioned schema management.

- Containerize with Docker and add basic CI/CD.