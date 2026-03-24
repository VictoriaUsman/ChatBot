from fastapi import APIRouter
from models.chat import ChatRequest, ChatResponse, Action
from services.search import search
from services.openai import generate_response

router = APIRouter()

ERROR_RESPONSE = ChatResponse(
    text="I'm having some trouble right now. Please try again or contact ROMTech at romtech.com/contact/.",
    actions=[
        Action(type="link", label="Contact ROMTech", url="https://romtech.com/contact/"),
    ],
)


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    try:
        search_results = await search(request.currentMessage)

        text, actions = await generate_response(
            current_message=request.currentMessage,
            recent_messages=request.messages,
            retrieved_context=search_results,
        )

        return ChatResponse(text=text, actions=actions)

    except Exception:
        return ERROR_RESPONSE
