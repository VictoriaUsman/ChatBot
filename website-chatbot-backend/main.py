from fastapi import FastAPI
from routers.chat import router

app = FastAPI(title="ROMTech Chatbot API")

app.include_router(router)
