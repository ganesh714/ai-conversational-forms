# AI-Powered Conversational Form Builder

This project is a full-stack application featuring a conversational AI that generates complex web forms based on natural language. It leverages Google's Gemini LLM to interpret user requests, ensures the output adheres strictly to a JSON Schema (Draft 7), and dynamically renders the UI using React.

## Features

- **Multi-turn Conversational AI:** The system remembers context across turns to refine form generation.
- **Strict JSON Validation:** Server-side validation using `ajv` guarantees that the LLM generates valid JSON Schemas, with automatic retry logic if the generation fails.
- **Ambiguity Detection:** Detects ambiguous user requests and asks for clarification before attempting to generate a form.
- **Real-time Rendering:** The React frontend automatically re-renders the form as soon as a new schema is returned from the backend.
- **Conditional Logic (`x-show-when`):** Custom extension allowing form fields to conditionally appear based on the state of other fields.
- **Schema Diffing:** Visual representation of changes across iterations of the schema.
- **Premium UI:** Custom modern design with sleek dark mode, micro-animations, and vibrant accents.
- **Export Formats:** Easily export the finalized form as JSON Schema, cURL commands, or React component code snippets.

## Architecture

- **Backend:** Node.js, Express, `@google/generative-ai`, `ajv`. Handles all AI interaction, session state, and schema validation.
- **Frontend:** React, Vite, `@rjsf/core`, `json-diff`. Implements the split-pane chat interface and dynamic form rendering.
- **Infrastructure:** Containerized via Docker (`docker-compose.yml`) for one-command startup.

## Getting Started

1. Set up the environment variables:
   ```bash
   cp backend/.env.example backend/.env
   # Add your Gemini LLM_API_KEY inside backend/.env
   ```

2. Start the application:
   ```bash
   docker-compose up --build
   ```

3. Open the frontend:
   ```
   http://localhost:3000
   ```
