# AI Writing Assistant

A full-stack AI Writing Assistant built with React (Vite), Express, SQLite (`better-sqlite3`), and a provider-agnostic LLM wrapper supporting Anthropic (Claude) and OpenAI (GPT-4o).

## Features

- **Content Generation**: Generate blog posts, emails, and social media posts from a topic/brief.
- **Tone & Length Control**: Choose from Formal, Casual, or Persuasive tones and Short, Medium, or Long output.
- **Multi-turn Refinement**: Chat panel to iteratively refine generated content with full conversation history.
- **Saved Drafts**: Persist, view, and delete drafts in a local SQLite database.
- **Provider Toggle**: Switch between Anthropic (Claude) and OpenAI (GPT-4o).
- **Prompt Templates**: Quick-start templates for product launches, job postings, and event invitations.
- **Export & Copy**: Export generated content as `.md` files or copy to clipboard.
- **Usage Tracking & Dark Mode**: Session token counter and light/dark theme toggle.

## Setup

### 1. Backend (`server`)

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and add your API keys:

```env
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
OPENAI_API_KEY=sk-proj-your-key-here
DEFAULT_LLM_PROVIDER=anthropic
PORT=3001
```

Start the backend server:

```bash
npm run dev
```

The API will run on `http://localhost:3001`.

### 2. Frontend (`client`)

In a separate terminal:

```bash
cd client
npm install
npm run dev
```

The React app will run on `http://localhost:5173`.
