# Serverless Resume API — Render Demo

This is a Render-compatible demonstration of the resume REST API using Node.js and Express.

## Endpoints

- `GET /`
- `GET /health`
- `GET /personal`
- `GET /experience`
- `GET /education`
- `GET /skills`

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:10000`.

## Deploy on Render

1. Upload this project to a GitHub repository.
2. Sign in at https://render.com/.
3. Select **New + → Web Service**.
4. Connect the GitHub repository.
5. Choose **Node** as runtime.
6. Build command: `npm install`
7. Start command: `npm start`
8. Click **Deploy Web Service**.

The `render.yaml` file can also be used for Blueprint deployment.

## Optional API key

To protect endpoints on Render, add an environment variable named `API_KEY` in Render's Environment tab. Then send the value in the `x-api-key` request header. This is a simple application-level demo, not an API Gateway usage plan.

## Assignment limitation

This Render demo does NOT implement AWS Lambda, Amazon API Gateway, DynamoDB, API Gateway Usage Plans, or AWS CloudFormation. It is useful as a live demonstration, but it does not replace the AWS-specific assignment requirements. The JSON file is read from the deployed app's filesystem.
