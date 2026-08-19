from google import genai
from app.config.settings import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_question_paper(text: str):

    prompt = f"""
    You are a university professor.

    Generate a question paper based on the following study material.

    Format:

    Section A
    - 5 MCQs

    Section B
    - 5 Short Answer Questions

    Section C
    - 2 Long Answer Questions

    Study Material:
    {text}
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=prompt
    )

    return response.text