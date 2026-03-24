from models.chat import Message


async def search(query: str) -> list[dict]:
    """
    Query Azure AI Search for relevant knowledge base chunks.
    Returns a list of result dicts with chunkText, sourceTitle, sourceUrl.
    """
    # TODO: replace with real Azure AI Search call
    return [
        {
            "chunkText": "This is a stub search result.",
            "sourceTitle": "Stub Source",
            "sourceUrl": "https://romtech.com/",
        }
    ]
