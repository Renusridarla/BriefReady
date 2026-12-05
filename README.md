# BriefReady

**From vague requests to clear project briefs.**

BriefReady is an AI-assisted web application that converts vague or incomplete client project requests into structured, evidence-based requirement breakdowns, editable project briefs, and prioritised client clarification questions.

---

## Key Features

- **Smart Requirement Extraction**: Splits raw client messages or emails into discrete requirements.
- **Evidence-Based Classification**:
  - **Confirmed** (green): Explicitly stated and sufficiently specific, anchored to an exact source phrase.
  - **Unclear** (orange): Mentioned using subjective or ambiguous wording (e.g., *"simple"*, *"modern"*, *"quickly"*).
  - **Missing** (red): Essential details absent from the request (e.g., deadline, payment gateway, product count, admin dashboard), with `sourcePhrase: null`.
- **Editable Project Brief**: Auto-generated brief using confirmed scope only—unresolved fields default to **"To Be Confirmed"**—with direct inline editing and one-click Markdown/text copy.
- **Clarification Questions Checklist**: Prioritised (`High`, `Medium`, `Low`) questions with individual and bulk copy actions.
- **Transparent Demo Mode**: Runs deterministic sample analysis when `GEMINI_API_KEY` is not set, clearly labelled so demo results are never mistaken for live AI output.

---

## Folder Structure

```text
.
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── controllers/
│   │   │   └── analyzeController.js
│   │   ├── routes/
│   │   │   └── analyzeRoutes.js
│   │   ├── services/
│   │   │   ├── demoAnalysisService.js
│   │   │   └── geminiService.js
│   │   └── utils/
│   │       └── validation.js
│   └── tests/
│       └── analyze.test.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── components/
        │   ├── AnalysisDashboard.jsx
        │   ├── AnalysisResults.jsx
        │   ├── ClarificationQuestions.jsx
        │   ├── DemoBanner.jsx
        │   ├── EditableBrief.jsx
        │   ├── Footer.jsx
        │   ├── LandingPage.jsx
        │   ├── Logo.jsx
        │   └── Navbar.jsx
        ├── services/
        │   └── api.js
        └── utils/
            └── formatters.js
```

---

## Prerequisites

- **Node.js** v18+ (tested with v24.13.0)
- **npm** v9+
- Optional: A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

---

## Installation

Install backend and frontend dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```

---

## Configuration (Gemini API Key)

1. Copy `backend/.env.example` to `backend/.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Open `backend/.env` and set your Gemini API key:
   ```env
   PORT=5000
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   CORS_ORIGIN=http://localhost:5173
   DEMO_MODE=false
   ```
   - Never place `GEMINI_API_KEY` inside `frontend/` or any `VITE_*` variable.
   - If `GEMINI_API_KEY` is left empty (or `DEMO_MODE=true`), BriefReady runs in **Demo Mode** with clearly labelled sample analysis.

---

## Running the Application

Start both servers in separate terminals:

**1. Start the Backend API (`http://localhost:5000`):**
```bash
cd backend
npm run dev
```

**2. Start the Frontend (`http://localhost:5173`):**
```bash
cd frontend
npm run dev
```

Vite proxies `/api/*` requests to `http://localhost:5000` automatically.

---

## Running Tests & Production Build

**Backend tests:**
```bash
cd backend
npm test
```

**Frontend production build:**
```bash
cd frontend
npm run build
```

---

## API Reference

### `GET /api/health`
Returns server status and whether Gemini AI or Demo Mode is active.

### `POST /api/analyze`
Request body:
```json
{
  "requestText": "Build a simple shopping website with login, product pages and payment options."
}
```
Returns structured `projectTitle`, `requirements` (`Confirmed` / `Unclear` / `Missing` with `sourcePhrase` and `reason`), `brief`, `clarificationQuestions`, and `meta`.
