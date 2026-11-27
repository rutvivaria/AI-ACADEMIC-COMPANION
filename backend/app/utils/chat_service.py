# from google import genai
# from app.config.settings import GEMINI_API_KEY

# client = genai.Client(api_key=GEMINI_API_KEY)


# def generate_chat_response(message: str, history: list):

#     print("1️⃣ Chat service started")

#     conversation = ""

#     for item in history:
#         role = item["role"]

#         if role == "user":
#             conversation += f"Student: {item['content']}\n"

#         elif role == "assistant":
#             conversation += f"AI Assistant: {item['content']}\n"

#     print("2️⃣ Prompt created")

#     prompt = f"""
#     You are an AI Academic Assistant.
    
#     Your job is to help students understand academic concepts clearly
#     and in a student-friendly way.
    
#     Maintain context from the previous conversation.
    
#     If the student's new question is related to the previous topic,
#     understand the context and answer accordingly.
    
#     For example:
    
#     Student: Explain Python.
#     AI Assistant: [answer about Python]
    
#     Student: Explain loops.
#     In this case, understand that the student most likely means
#     loops in Python rather than asking about loops in an unrelated context.
    
#     If the question is ambiguous and the previous context does not
#     make the meaning clear, ask the student for clarification.
    
#     Previous conversation:
#     {conversation}
    
#     Current student question:
#     {message}
    
#     Give a clear and helpful answer.
    
#     Format your response using Markdown when useful.
    
#     Use:
#     - Headings for major sections
#     - Bullet points for lists
#     - Numbered lists for steps
#     - Bold text for important terms
#     - Code blocks for programming code
#     - Short paragraphs instead of large walls of text
    
#     Do not unnecessarily over-format simple answers.
#     """
    

#     print("3️⃣ Calling Gemini...")

#     try:
#         response = client.models.generate_content(
#         model="gemini-3.5-flash",
#         contents=prompt
#     )

#     print("4️⃣ Gemini response received")
#     print("Response:", response.text)

#     return response.text

#     except Exception as e:
#         print("❌ GEMINI ERROR:", repr(e))
#         raise
    
# # def generate_chat_response(message: str, history: list):

# #     conversation = ""

# #     for item in history:
# #         role = item["role"]

# #         if role == "user":
# #             conversation += f"Student: {item['content']}\n"

# #         elif role == "assistant":
# #             conversation += f"AI Assistant: {item['content']}\n"

# #     prompt = f"""
# # You are an AI Academic Assistant.

# # Your job is to help students understand academic concepts clearly
# # and in a student-friendly way.

# # Maintain context from the previous conversation.

# # If the student's new question is related to the previous topic,
# # understand the context and answer accordingly.

# # For example:

# # Student: Explain Python.
# # AI Assistant: [answer about Python]

# # Student: Explain loops.
# # In this case, understand that the student most likely means
# # loops in Python rather than asking about loops in an unrelated context.

# # If the question is ambiguous and the previous context does not
# # make the meaning clear, ask the student for clarification.

# # Previous conversation:
# # {conversation}

# # Current student question:
# # {message}

# # Give a clear and helpful answer.

# # Format your response using Markdown when useful.

# # Use:
# # - Headings for major sections
# # - Bullet points for lists
# # - Numbered lists for steps
# # - Bold text for important terms
# # - Code blocks for programming code
# # - Short paragraphs instead of large walls of text

# # Do not unnecessarily over-format simple answers.
# # """

# #     response = client.models.generate_content(
# #         model="gemini-3.5-flash",
# #         contents=prompt
# #     )

    

# #     return response.text


from google import genai
from app.config.settings import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)


async def generate_chat_response(message: str, history: list):

    print("1️⃣ Chat service started")
    print("History length:", len(history))

    conversation = ""

    for item in history:
        role = item["role"]
        content = item["content"]

        if role == "user":
            conversation += f"Student: {content}\n"

        elif role == "assistant":
            conversation += f"AI Assistant: {content}\n"

    print("2️⃣ Conversation created")

    prompt = f"""
You are an AI Academic Assistant.

Help the student understand academic concepts clearly
and in a student-friendly way.

Maintain context from the previous conversation.

If the new question is related to the previous topic,
use the previous context to understand it.

Previous conversation:
{conversation}

Current student question:
{message}

Give a clear and helpful answer.

Use Markdown when useful:
- Headings
- Bullet points
- Numbered lists
- Bold text
- Code blocks for programming code

Keep the answer easy to understand.
"""

    print("3️⃣ Calling Gemini...")

    try:

        response = await client.aio.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        print("4️⃣ Gemini response received")

        if not response.text:
            print("❌ Empty Gemini response")
            return "Sorry, I couldn't generate a response."

        print("✅ Response generated successfully")

        return response.text

    except Exception as e:

        print("❌ GEMINI ERROR:", repr(e))

        return "Sorry, something went wrong while generating the response."