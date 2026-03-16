# Jisho API Wrapper

A clean, production-ready Serverless API wrapper for the public Jisho.org dictionary API, built with [SST (Serverless Stack) Ion](https://ion.sst.dev/).

## Overview

This project exposes a single AWS API Gateway endpoint (`POST /translate`) that accepts a search term, queries the Jisho API behind the scenes, and returns a simplified, strictly-typed JSON response containing the word, its primary reading (furigana), and a list of English meanings.

## Tech Stack

- **Infrastructure**: SST (Serverless Stack) v3 (Ion) deployed on AWS (Lambda & API Gateway)
- **Language**: TypeScript (Node.js 20)
- **Testing**: Vitest
- **Code Quality**: ESLint, Prettier
- **CI/CD**: GitHub Actions

## Setup & Development

### Prerequisites

- Node.js (v20+)
- AWS account configured locally (`~/.aws/credentials`)

### Local Development

To install dependencies and start the local dev environment:

```bash
npm install
npm run dev
```

### Testing

Run the Vitest test suite (includes unit tests and mocked API integration tests):

```bash
npm run test
```

### Linting & Formatting

```bash
npm run typecheck
npm run lint
npm run format
```

## API Usage

**Endpoint:** `POST /translate`

**Request:**

```bash
curl -X POST https://<your-api-id>.execute-api.us-east-1.amazonaws.com/translate \
  -H "Content-Type: application/json" \
  -d '{"word": "taberu"}'
```

**Response (200 OK):**

```json
{
  "word": "食べる",
  "reading": "たべる",
  "meanings": ["to eat", "to live on (e.g. a salary)", "to receive (e.g. a blow)"]
}
```

## Deployment

To deploy this project to AWS for production use:

```bash
npm run deploy
```
