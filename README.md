# Serverless AI Lambda Demo

A serverless lambda function that integrates with Vercel AI SDK for text generation, inspired by the data sufficiency checker pattern.

## Features

- HTTP endpoint for AI text generation
- Local invocation capability
- Data sufficiency checking functionality
- CORS support
- Error handling

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Add your OpenAI API key to `.env`:

```
OPENAI_API_KEY=your_actual_api_key_here
```

## Usage

### HTTP Invocation (Local Development)

1. Start the local server:

```bash
npm run dev
```

2. Send POST request to `http://localhost:3000/process`:

```bash
curl -X POST http://localhost:3000/dev/process \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello! Hope you are doing well.", "name": "John"}'
```

### Local Command Line Testing

```bash
npm run build
npm run invoke:local
```

### Deployment

```bash
npm run deploy
```

## API Schema

### POST /process

Request body:

```json
{
  "message": "Your message here",
  "name": "optional_sender_name"
}
```

Response:

```json
{
  "reply": "Warm greeting with inspiring thought for the day",
  "originalMessage": "Your message here",
  "name": "sender_name_if_provided",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Project Structure

```
├── src/
│   ├── handler.ts      # Main lambda handler
│   └── local.ts        # Local testing script
├── serverless.ts       # Serverless configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Dependencies and scripts
└── .env.example        # Environment variables template
```
