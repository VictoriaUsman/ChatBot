from models.chat import Message, Action


async def generate_response(
    current_message: str,
    recent_messages: list[Message],
    retrieved_context: list[dict],
) -> tuple[str, list[Action]]:
    """
    Send a prompt to Azure OpenAI and return the response text and actions.
    """
    # TODO: replace with real Azure OpenAI call
    return (
        "This is a stub response from the chatbot.",
        [],
    )
