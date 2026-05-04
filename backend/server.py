from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fetcher import get_news
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Newsroom Triage API is running"}

@app.get("/stories")
def stories():
    all_stories = get_news()

    for story in all_stories:
        if "score" not in story:
            story["score"] = random.randint(20, 40)

    top_stories = sorted(all_stories, key=lambda x: x["score"], reverse=True)[:5]

    return {
        "top_stories": top_stories,
        "all_stories": all_stories
    }
