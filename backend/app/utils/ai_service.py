from google import genai
from app.config.settings import GEMINI_API_KEY

print("✅ AI Service Loaded Successfully")

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_summary(text: str):
    prompt = f"""
    You are an AI Academic Assistant.

    Generate a concise study summary of the following content.

    Content:
    {text}
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text

