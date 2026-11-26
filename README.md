# AI Resume Analyzer

A full-stack MERN web app where a user uploads a resume (PDF or DOCX), pastes a
job description, and an AI model returns a detailed, recruiter-grade **ATS
evaluation report** covering 10 analysis steps: compatibility scores, executive
summary, keyword analysis, skills-gap analysis, experience review, ATS fixes,
recruiter verdict, interview prep, resume rewrites, and a final action plan.

**Stack:** React (Vite) · Node.js + Express · MongoDB (Mongoose) · OpenAI API ·
JWT auth · Multer + pdf-parse + mammoth for file parsing.

```
resume-analyzer/
├── server/     Express API, MongoDB models, JWT auth, OpenAI analysis
└── client/     React (Vite) SPA
```

## Prerequisites

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI
- An OpenAI API key

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env      # then edit .env
npm run dev               # starts on http://localhost:5000
```

Edit `server/.env`:

| Variable         | Description                                   |
| ---------------- | --------------------------------------------- |
| `PORT`           | API port (default 5000)                       |
| `CLIENT_URL`     | Frontend origin for CORS (default 5173)       |
| `MONGO_URI`      | MongoDB connection string                     |
| `JWT_SECRET`     | Long random string for signing tokens         |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d`                      |
| `OPENAI_API_KEY` | Your OpenAI key                               |
| `OPENAI_MODEL`   | Model, default `gpt-4o-mini` (supports JSON)  |

## 2. Frontend setup

```bash
cd client
npm install
cp .env.example .env      # optional; dev proxy works out of the box
npm run dev               # starts on http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:5000`, so no CORS config
is needed in development. For production, set `VITE_API_URL` to your API base URL
and rebuild (`npm run build`).

## API reference

Auth (`/api/auth`)

| Method | Route       | Body                        | Notes            |
| ------ | ----------- | --------------------------- | ---------------- |
| POST   | `/register` | `{ name, email, password }` | Returns JWT      |
| POST   | `/login`    | `{ email, password }`       | Returns JWT      |
| GET    | `/me`       | —                           | Bearer token     |

Analysis (`/api/analysis`, all require `Authorization: Bearer <token>`)

| Method | Route  | Body                                                     |
| ------ | ------ | -------------------------------------------------------- |
| POST   | `/`    | multipart: `resume` file **or** `resumeText`, `jobDescription`, `jobTitle` |
| GET    | `/`    | List your analyses                                       |
| GET    | `/:id` | Full report for one analysis                             |
| DELETE | `/:id` | Delete an analysis                                       |

## How it works

1. The user uploads a resume; Multer keeps it in memory and `pdf-parse` /
   `mammoth` extract plain text server-side.
2. The text plus the job description are sent to OpenAI with a strict system
   prompt (`server/services/prompt.js`) that forces a **JSON-only** structured
   report matching the 10-step schema.
3. The report is stored in MongoDB against the user and rendered as an
   interactive report in the React client (`ReportView.jsx`), with score bars,
   keyword tables, and before/after bullet rewrites. Reports are printable to PDF.

## Notes & next steps

- The AI is instructed to be brutally honest and evidence-based, but LLM output
  can still vary — treat scores as guidance, not absolute truth.
- Rate limiting is applied to the analysis endpoint (30 requests / 15 min).
- To swap to Google Gemini, replace `server/services/openaiService.js` with a
  Gemini client that returns the same JSON shape; the rest of the app is
  provider-agnostic.
- Consider adding: server-side JSON schema validation of the AI response,
  streaming progress, and a shareable public report link.
```
"# resume-analyzer" 
