# AI Academic Companion 

AI Academic Companion is an AI-powered system that helps students study more effectively using their academic materials. It provides various AI-based features to support learning and exam preparation.

## Features

File Upload: Upload PDF files.

Summarization: Generate summaries of study materials.

Important Topics: Extract important topics from uploaded files.

Question Paper Generation: Generate example question papers.

AI Chat: Ask academic questions and clear doubts.

Study Planner: Generate personalized study plans.

Study Report: View learning activities and feature usage through graphs and reports.

## Technologies Used

Frontend: React.js, Bootstrap, CSS

Backend: Python, FastAPI

Database: MongoDB

AI: Google Gemini API, RAG

Tools: VS Code, Git, GitHub, Swagger

## Installation and Setup

1. Clone the repository

git clone https://github.com/rutvivaria/AI-ACADEMIC-COMPANION.git

2. Backend Setup

- cd backend
- python -m venv venv
- venv\Scripts\activate
- pip install -r requirements.txt
- python -m uvicorn app.main:app --reload

3. Frontend Setup

Open another terminal:

- cd frontend
- npm install
- npm run dev

Note: Configure the required environment variables (MongoDB connection string and Gemini API key) in the backend .env file before running the application.

## API Documentation

### FastAPI Swagger Documentation:

http://localhost:8000/docs

## Project Details

Project: AI Academic Companion

Course: BSc Computer Science – Semester 5

Description: An academic assistance system that uses Artificial Intelligence to simplify studying, support exam preparation, and organize learning activities.
