from fastapi import FastAPI
from app.database.mongodb import db
from app.api.routes.user_routes import router as user_router
from app.api.routes.file_routes import router as file_router
from app.api.routes.summary_routes import router as summary_router
from app.api.routes.topics_routes import router as topics_router
from app.api.routes.question_routes import router as question_router
from app.api.routes.planner_routes import router as planner_router
from app.api.routes.activity_routes import router as activity_router
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.chat_routes import router as chat_router
from fastapi.staticfiles import StaticFiles


app = FastAPI(
    title="AI Academic Companion API",
    version="1.0.0"
)

app.mount(
    "/generated_reports",
    StaticFiles(directory="generated_reports"),
    name="generated_reports"
)

app.include_router(user_router)
app.include_router(file_router)
app.include_router(summary_router)
app.include_router(topics_router)
app.include_router(question_router)
app.include_router(planner_router)
app.include_router(activity_router)
app.include_router(chat_router)



@app.get("/")
def home():
    return {"message": "Welcome to AI Academic Companion API"}



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)