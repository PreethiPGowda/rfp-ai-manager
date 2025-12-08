# rfp-ai-manager
An AI system that manages RFP processing and vendor evaluation.

1. Project Setup
1.1 Prerequisites

Ensure you have the following installed:

Node.js: v18+

npm or yarn

PostgreSQL: v14 or above

AI Provider API Key (Groq/OpenAI)

Email Service Credentials (SMTP)

Create a .env file
DATABASE_URL=postgresql://user@localhost:5432/rfp_ai_db
PORT=4000
NODE_ENV=development
GORQAI_API_KEY=gsk_example

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=user@gmail.com
SMTP_PASSWORD=examplepassword
EMAIL_FROM="RFP System <no-reply@example.com>" 

1.2 Installing Dependencies
Backend
cd backend
npm install
npm run migrate   
npm run dev

Frontend
cd frontend
npm install
npm run dev

1.3 Configuring Email Sending

This project uses SMTP via Nodemailer.

Steps:

Add SMTP credentials in .env

Configure provider:

Gmail → requires App Password

SendGrid/SES → add API credentials accordingly

Email sending is triggered via:

POST /api/v1/rfps/:id/send-invites

1.4 Running the Project Locally

Start PostgreSQL

Update .env

Run backend:

npm run dev

Seed optional vendor/RFP sample data

Test using Postman

1.5 Seed Data

2. Tech Stack
Backend

Node.js

TypeScript

Express.js

PostgreSQL (pg)

Nodemailer

Groq/OpenAI LLM API

Frontend

React + Vite (optional)

AI Provider

Groq (Chat Completions API)

Key Libraries

pg

uuid

zod (if used)

nodemailer

express

3. API Documentation
3.1 Create RFP (AI-Generated)

POST /api/v1/rfps/from-text

Request Body
{
  "title": "Laptops Purchase",
  "description": "Need laptops, budget 50k USD"
}

Success Response
{
  "id": "uuid",
  "title": "Laptops Purchase"
}

3.2 Create Vendor Invites

POST /api/v1/rfps/:id/invite

Body
{
  "vendorIds": ["v1", "v2"]
}

Response
[
  {
    "id": "uuid",
    "vendorId": "v1",
    "status": "INVITED"
  }
]

3.3 Send Invitations

POST /api/v1/rfps/:id/send-invites

Success Response
{ "count": 2 }

Error
{ "error": "RFP not found" }

3.4 List Invitations

GET /api/v1/rfps/:id/invites

Returns all vendor invites for an RFP

4. Decisions & Assumptions
4.1 Key Design Decisions

PostgreSQL chosen for relational RFP/vendor workflows

Separate tables for RFPs, vendors, and invite statuses

AI parser converts unstructured text → structured RFP JSON

Email sending integrated into transactional workflow

Service-layer architecture (controller → service → DB)

4.2 Assumptions

Vendor emails already exist in DB

AI returns valid structured JSON (validated before parse)

Proposal submission is via email (no portal yet)

Budget, currency, delivery dates may be unstructured

No file upload support for proposals

Email template is basic and can be customized later.

5. AI Tools Usage
5.1 Tools Used

ChatGPT

Groq API

GitHub Copilot

VS code IDE

5.2 How AI Helped

Generated boilerplate Express routes & service structure

Suggested SQL improvements

Assisted debugging of TypeScript errors

Helped design RFP parsing logic

Created email templates & workflow ideas

Provided validation & error-handling improvements

5.3 Notable Prompt Styles

“Convert this unstructured procurement text into clean JSON fields.”

“Give me DB schema for RFP + vendor invites.”

“Fix TypeScript router error: handler must be a function.”

“Improve transactional logic for invitations.”

5.4 Key Learnings from AI Usage

Proper system prompts guarantee consistent JSON

Multi-model testing improves reliability

Code review with AI helps catch edge cases

AI-assisted architecture decisions accelerate development

Validating AI output is crucial for DB safety