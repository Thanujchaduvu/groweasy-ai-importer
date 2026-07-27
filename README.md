# GrowEasy AI Importer

Backend service that lets users upload CSV files and uses AI to intelligently parse, validate, and map the data — instead of requiring users to match a rigid column format.

## Features
- CSV upload via Multer
- AI-assisted column detection/mapping using Google Gemini
- Schema validation with Zod
- REST API built with Express + TypeScript

## Tech Stack
Node.js, Express, TypeScript, Google Gemini (`@google/genai`), csv-parser, Multer, Zod

## Setup
\`\`\`bash
cd backend
npm install
npm run dev
\`\`\`

Add your Gemini API key to a `.env` file before running.
