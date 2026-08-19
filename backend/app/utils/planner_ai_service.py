from google import genai
from app.config.settings import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_study_plan(text: str):

    prompt = f"""
    You are an expert academic mentor.

    Create a well-structured study plan based on the following syllabus.

    The study plan should include:
    - Daily tasks
    - Weekly goals
    - Revision schedule
    - Final revision before exam

    Study Material:
    {text}
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=prompt
    )

    return response.text