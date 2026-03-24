# Introduction

This is the backend API for the ROMTech Website Chatbot. It receives chat requests from the frontend widget, retrieves relevant content from Azure AI Search, and generates responses using Azure OpenAI. It is built with Python and FastAPI and is designed to run in Azure Container Apps.

# Getting Started

## Prerequisites

- Python 3.11 or higher
- pip

## Installation

1. Clone the repository and navigate to the backend folder:
   ```bash
   cd website-chatbot-backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Copy the environment variable template and fill in your Azure credentials:
   ```bash
   cp .env.example .env
   ```

## Running Locally

```bash
python -m uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

Interactive API docs are available at `http://localhost:8000/docs`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| AZURE_SEARCH_ENDPOINT | Azure AI Search endpoint URL |
| AZURE_SEARCH_KEY | Azure AI Search API key |
| AZURE_SEARCH_INDEX | Azure AI Search index name |
| AZURE_OPENAI_ENDPOINT | Azure OpenAI endpoint URL |
| AZURE_OPENAI_KEY | Azure OpenAI API key |
| AZURE_OPENAI_DEPLOYMENT | Azure OpenAI deployment name |

## API Reference

### POST /chat

Accepts a chat request from the frontend and returns a chatbot response.

Request body shape is defined in `models/chat.py` and follows the agreed frontend-backend contract.

# Project Structure

```
website-chatbot-backend/
├── main.py           # FastAPI app entry point
├── requirements.txt  # Python dependencies
├── .env.example      # Environment variable template
├── routers/          # API route definitions
├── controllers/      # Business logic layer
├── services/         # Azure AI Search and Azure OpenAI calls
├── integrations/     # Azure client setup
├── middleware/       # Request/response middleware
├── models/           # Pydantic request and response models
├── prompts/          # Prompt templates for Azure OpenAI
├── config/           # App configuration and settings
└── utils/            # Shared helper functions
```

# Build and Test

To run the server and verify it is working:

```bash
python -m uvicorn main:app --reload
```

Then open `http://localhost:8000/docs` and send a test request to `POST /chat`.

# Contribute

- All contract changes must be reviewed before implementation to avoid drift between frontend and backend.
- Azure credentials must never be committed to the repository. Use `.env` locally and environment variables in Azure Container Apps.
- Keep service logic in `services/`, route logic in `routers/`, and business logic in `controllers/`.