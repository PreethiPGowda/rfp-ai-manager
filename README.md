# RFP AI Manager
An AI-powered system for automating RFP creation, vendor invitations, proposal handling, and vendor evaluation.

---

# 1. Project Setup

## 1.1 Prereqßuisites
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