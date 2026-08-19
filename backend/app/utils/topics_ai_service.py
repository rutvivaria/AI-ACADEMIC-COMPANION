from google import genai
from app.config.settings import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_topics(text: str):

    prompt = f"""
    You are an AI Academic Assistant.

    Read the following study material and extract the 10 most important topics.

    Return only the topic names as bullet points.

    Content:
    {text}
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=prompt
    )

    return response.text