# ROMTech Website Chatbot Contracts

This folder contains the core data contracts used between the major parts of the ROMTech Website Chatbot system.

The purpose of these contracts is to keep the frontend, backend, search layer, and AI integration aligned on:
- what data is being sent
- what shape that data should have
- which side is responsible for what

These are example payloads for implementation guidance. Final field names can be adjusted if needed, but the agreed structure should remain consistent across all developers.

---

# Contract List

## 1. Frontend → Backend

This request is sent from the WordPress/React chat widget to the backend API in Azure Container Apps.

It is used to:
- send the current user message
- send the current conversation state
- provide page context
- allow the backend to choose the recent messages used as AI context

### Purpose
This contract connects the frontend widget to the backend chatbot API.

### Example
```json
{
  "conversationId": "conv_12345",
  "currentMessage": "How do I contact ROMTech?",
  "messages": [
    {
      "role": "assistant",
      "text": "Hi, how can I help you today?"
    },
    {
      "role": "user",
      "text": "How do I contact ROMTech?"
    }
  ],
  "pageContext": {
    "url": "https://romtech.com/",
    "section": "home"
  }
}
```

### Notes
- `conversationId` is generated and maintained by the frontend
- `currentMessage` is the newest user message
- `messages` is the visible conversation payload
- `pageContext` gives the backend optional awareness of where the user is on the site

---

## 2. Backend → Azure AI Search

This request is sent from the backend to Azure AI Search.

It is used to:
- submit the user’s query text
- provide any retrieval controls
- request the most relevant content from the indexed ROMTech knowledge base

### Purpose
This contract connects the backend orchestration layer to the Azure AI Search retrieval layer.

### Example
```json
{
  "queryText": "How do I contact ROMTech?",
  "filters": [],
  "top": 5
}
```

### Notes
- `queryText` is the text submitted for retrieval
- `filters` can be used later if the search layer needs metadata filtering
- `top` is the number of results requested

---

## 3. Azure AI Search → Backend

This response is returned from Azure AI Search to the backend.

It is used to:
- return the most relevant knowledge-base chunks
- provide source metadata
- give the backend the content needed to build the final AI prompt

### Purpose
This contract connects the Azure AI Search retrieval layer back to the backend.

### Example
```json
{
  "results": [
    {
      "chunkText": "Contact ROMTech through the contact page or call the support line.",
      "sourceTitle": "Contact Page",
      "sourceUrl": "https://romtech.com/contact/"
    }
  ]
}
```

### Notes
- `chunkText` is the actual retrieved content
- `sourceTitle` and `sourceUrl` provide source metadata
- the backend chooses what retrieved content to include in the final prompt

---

## 4. Backend → Azure OpenAI

This payload represents the final prompt structure sent from the backend to Azure OpenAI.

It is used to:
- provide the system instructions
- provide recent conversation context
- provide the latest user message
- provide retrieved ROMTech knowledge-base content

### Purpose
This contract connects the backend orchestration layer to Azure OpenAI for response generation.

### Example
```json
{
  "systemInstructions": "You are the ROMTech website assistant. Answer only from approved ROMTech content.",
  "recentMessages": [
    {
      "role": "assistant",
      "text": "Hi, how can I help you today?"
    },
    {
      "role": "user",
      "text": "How do I contact ROMTech?"
    }
  ],
  "currentMessage": "How do I contact ROMTech?",
  "retrievedContext": [
    {
      "text": "Contact ROMTech through the contact page or call the support line.",
      "sourceTitle": "Contact Page"
    }
  ]
}
```

### Notes
- `systemInstructions` defines the behavior boundaries for the model
- `recentMessages` is selected by the backend from the frontend-supplied conversation
- `currentMessage` is the newest user input
- `retrievedContext` contains the search results chosen for grounding

---

## 5. Backend → Frontend Success Response

This response is returned from the backend to the frontend after a successful chatbot request.

It is used to:
- display the chatbot’s response text
- render safe structured actions such as links or phone numbers

### Purpose
This contract connects the backend response layer back to the frontend widget.

### Example
```json
{
  "text": "You can contact ROMTech through our contact page or by phone.",
  "actions": [
    {
      "type": "link",
      "label": "Contact ROMTech",
      "url": "https://romtech.com/contact/"
    },
    {
      "type": "phone",
      "label": "Call ROMTech",
      "value": "+1-800-000-0000"
    }
  ]
}
```

### Notes
- `text` is the assistant’s visible message
- `actions` must be structured data, not raw HTML
- approved action types currently include:
  - `link`
  - `phone`
  - `email`

---

## 6. Backend → Frontend Error Response

This response is returned when the backend cannot successfully complete the request.

It is used to:
- show a safe fallback message
- provide a backup path for the user to contact ROMTech

### Purpose
This contract defines the standard fallback response from the backend to the frontend.

### Example
```json
{
  "text": "I’m having some trouble right now. Please try again, give us a call at +1-800-000-0000, or send us a message at romtech.com/contact/.",
  "actions": [
    {
      "type": "link",
      "label": "Contact ROMTech",
      "url": "https://romtech.com/contact/"
    },
    {
      "type": "phone",
      "label": "Call ROMTech",
      "value": "+1-800-000-0000"
    }
  ]
}
```

### Notes
- this is the standard fallback shape
- the frontend should be able to render this the same way as a normal chatbot response
- final phone number and contact URL should be updated before launch

---

# Implementation Rules

## Frontend rules
- frontend sends the current conversation payload to the backend
- frontend does not construct prompts
- frontend does not call Azure services directly
- frontend must not render raw HTML from the backend
- frontend must only render approved structured actions
- frontend must validate safe link protocols

## Backend rules
- backend validates all incoming request payloads
- backend selects the recent context window used for AI processing
- backend handles retrieval, prompt construction, and AI calls
- backend returns only frontend-safe structured responses
- backend logs conversations separately from live AI memory decisions

## Search rules
- Azure AI Search returns relevant content chunks plus source metadata
- Azure AI Search handles integrated vectorization in this project design

## AI rules
- Azure OpenAI receives only the final backend-constructed prompt
- the backend should send only the minimum necessary context to generate the response

---

# Final Notes

These contracts are intended to keep development aligned across:
- frontend
- backend
- search integration
- AI integration

Any contract changes should be reviewed before implementation to avoid drift between the frontend and backend.
