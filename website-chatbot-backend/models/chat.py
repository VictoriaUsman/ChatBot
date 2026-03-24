from pydantic import BaseModel
from typing import Literal


class PageContext(BaseModel):
    url: str
    section: str | None = None


class Message(BaseModel):
    role: Literal["user", "assistant"]
    text: str


class ChatRequest(BaseModel):
    conversationId: str
    currentMessage: str
    messages: list[Message]
    pageContext: PageContext | None = None


class Action(BaseModel):
    type: Literal["link", "phone", "email"]
    label: str
    url: str | None = None
    value: str | None = None


class ChatResponse(BaseModel):
    text: str
    actions: list[Action] = []
