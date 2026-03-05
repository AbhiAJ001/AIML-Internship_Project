"""
AI Dungeon Story Generator — FastAPI Backend
Integrates with Hugging Face Inference API for GPT-2/GPT-Neo text generation.
"""

import json
import os
import uuid
from datetime import datetime
from pathlib import Path
from typing import Optional

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ── Config ──────────────────────────────────────────────────────────────
load_dotenv()

HF_API_TOKEN = os.getenv("HF_API_TOKEN", "")
HF_API_URL = "https://api-inference.huggingface.co/models/gpt2"
STORIES_FILE = Path(__file__).parent / "stories.json"

# Genre prompt prefixes for thematic generation
GENRE_PREFIXES = {
    "Fantasy": "In a mystical realm of magic and ancient prophecies, ",
    "Sci-Fi": "In a distant future among the stars and advanced technology, ",
    "Mystery": "In the shadow-laden streets where secrets lurk at every corner, ",
    "Horror": "In the darkness where unspeakable terrors await the unwary, ",
}

# ── App Setup ───────────────────────────────────────────────────────────
app = FastAPI(
    title="AI Dungeon Story Generator API",
    description="Backend API for generating interactive stories using GPT models",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Pydantic Models ────────────────────────────────────────────────────
class GenerateRequest(BaseModel):
    prompt: str
    genre: str = "Fantasy"
    temperature: float = 0.8
    max_length: int = 200
    top_k: int = 50
    top_p: float = 0.95


class ContinueRequest(BaseModel):
    story_so_far: str
    prompt: Optional[str] = ""
    genre: str = "Fantasy"
    temperature: float = 0.8
    max_length: int = 200


class SaveRequest(BaseModel):
    title: str
    genre: str
    content: str


# ── Storage Helpers ─────────────────────────────────────────────────────
def load_stories() -> list[dict]:
    if STORIES_FILE.exists():
        with open(STORIES_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []


def save_stories(stories: list[dict]):
    with open(STORIES_FILE, "w", encoding="utf-8") as f:
        json.dump(stories, f, indent=2, ensure_ascii=False)


# ── HF Inference Helper ────────────────────────────────────────────────
def generate_text(
    prompt: str,
    temperature: float = 0.8,
    max_length: int = 200,
    top_k: int = 50,
    top_p: float = 0.95,
    num_return_sequences: int = 1,
) -> list[str]:
    """Call Hugging Face Inference API; fall back to built-in stories on error."""

    headers = {}
    if HF_API_TOKEN:
        headers["Authorization"] = f"Bearer {HF_API_TOKEN}"

    payload = {
        "inputs": prompt,
        "parameters": {
            "temperature": temperature,
            "max_new_tokens": max_length,
            "top_k": top_k,
            "top_p": top_p,
            "return_full_text": False,
            "num_return_sequences": num_return_sequences,
        },
    }

    try:
        resp = requests.post(HF_API_URL, json=payload, headers=headers, timeout=30)
        if resp.status_code == 200:
            data = resp.json()
            if isinstance(data, list):
                return [item.get("generated_text", "").strip() for item in data if item.get("generated_text", "").strip()]
        # Log but don't crash — we have a fallback
        print(f"HF API returned status {resp.status_code}: {resp.text[:200]}")
    except Exception as e:
        print(f"HF API error: {e}")

    return []


def fallback_stories(prompt: str, genre: str, count: int = 3) -> list[str]:
    """Generate thematic fallback stories when the HF API is unavailable."""
    genre_elements = {
        "Fantasy": {
            "settings": ["enchanted forest", "crystal palace", "dragon's lair", "ancient temple"],
            "characters": ["elven sage", "dark wizard", "brave knight", "mysterious sorceress"],
            "items": ["glowing sword", "ancient tome", "enchanted amulet", "crystal orb"],
        },
        "Sci-Fi": {
            "settings": ["space station", "alien planet", "quantum laboratory", "cybernetic city"],
            "characters": ["rogue android", "space captain", "alien diplomat", "quantum physicist"],
            "items": ["plasma rifle", "holographic map", "warp drive core", "neural implant"],
        },
        "Mystery": {
            "settings": ["foggy pier", "abandoned mansion", "dimly lit alley", "private library"],
            "characters": ["veteran detective", "mysterious informant", "elusive suspect", "cunning lawyer"],
            "items": ["coded letter", "hidden safe", "ancient key", "surveillance footage"],
        },
        "Horror": {
            "settings": ["cursed asylum", "forgotten cemetery", "shadow-filled basement", "isolated cabin"],
            "characters": ["vengeful spirit", "mad scientist", "cult leader", "cursed child"],
            "items": ["blood-stained journal", "rusted chains", "occult symbol", "flickering lantern"],
        },
    }

    elements = genre_elements.get(genre, genre_elements["Fantasy"])
    import random

    stories = []
    for i in range(count):
        random.seed(hash(prompt + str(i) + genre))
        setting = random.choice(elements["settings"])
        character = random.choice(elements["characters"])
        item = random.choice(elements["items"])

        templates = [
            f"The {setting} loomed before you as {prompt or 'your journey'} led you deeper into the unknown. "
            f"A {character} emerged from the shadows, holding a {item} that pulsed with otherworldly energy. "
            f"\"I've been waiting for someone brave enough to come this far,\" they whispered. "
            f"\"What you seek lies beyond the veil of reality itself — but the price of knowledge is steep.\" "
            f"The air crackled with tension as you weighed your options. Behind the {character}, a hidden passage "
            f"revealed itself, its walls inscribed with symbols that seemed to shift and dance in the flickering light.",

            f"Deep within the {setting}, {prompt or 'the adventure'} took an unexpected turn. "
            f"The {item} you'd been searching for was finally within reach, resting on a pedestal of "
            f"{'crystallized starlight' if genre == 'Sci-Fi' else 'ancient stone'}. But the {character} "
            f"stood between you and your prize, their eyes gleaming with {'artificial intelligence' if genre == 'Sci-Fi' else 'ancient wisdom'}. "
            f"\"Take it if you dare,\" they challenged, \"but know that it will change you forever.\" "
            f"The shadows seemed to pulse around you, alive with anticipation for your decision.",

            f"As you ventured through the {setting}, {prompt or 'your story'} reached its most critical moment. "
            f"The {character} revealed a truth that shook you to your core — the {item} wasn't just an artifact; "
            f"it was {'a piece of forgotten technology from a civilization that predated the universe' if genre == 'Sci-Fi' else 'a fragment of power that could reshape reality'}. "
            f"\"Choose wisely,\" the {character} warned, their voice echoing through {'the quantum void' if genre == 'Sci-Fi' else 'the ethereal mist'}. "
            f"Three paths materialized before you, each leading to a different destiny.",
        ]
        stories.append(templates[i % len(templates)])
    return stories


# ── API Endpoints ───────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "AI Dungeon Story Generator API", "status": "online"}


@app.post("/api/generate")
def generate_story(req: GenerateRequest):
    """Generate 3 story continuations from a prompt."""
    genre_prefix = GENRE_PREFIXES.get(req.genre, "")
    full_prompt = genre_prefix + req.prompt

    # Try HF API first
    continuations = []
    for i in range(3):
        texts = generate_text(
            full_prompt,
            temperature=max(0.5, req.temperature + (i * 0.1)),  # slight variation
            max_length=req.max_length,
            top_k=req.top_k,
            top_p=req.top_p,
        )
        if texts:
            continuations.append(texts[0])

    # Fallback if HF API didn't return enough
    if len(continuations) < 3:
        fallbacks = fallback_stories(req.prompt, req.genre, 3 - len(continuations))
        continuations.extend(fallbacks)

    return {"continuations": continuations[:3]}


@app.post("/api/continue")
def continue_story(req: ContinueRequest):
    """Continue an existing story with optional new direction."""
    context = req.story_so_far
    if req.prompt:
        context += f"\n\n{req.prompt}"

    genre_prefix = GENRE_PREFIXES.get(req.genre, "")
    # Use last 500 chars of context to stay within token limits
    trimmed = context[-500:]
    full_prompt = genre_prefix + trimmed

    continuations = []
    for i in range(3):
        texts = generate_text(
            full_prompt,
            temperature=max(0.5, req.temperature + (i * 0.1)),
            max_length=req.max_length,
        )
        if texts:
            continuations.append(texts[0])

    if len(continuations) < 3:
        fallbacks = fallback_stories(req.prompt or context[-100:], req.genre, 3 - len(continuations))
        continuations.extend(fallbacks)

    return {"continuations": continuations[:3]}


@app.post("/api/save")
def save_story(req: SaveRequest):
    """Save a story to local storage."""
    stories = load_stories()
    story = {
        "id": str(uuid.uuid4()),
        "title": req.title,
        "genre": req.genre,
        "content": req.content,
        "created_at": datetime.utcnow().isoformat(),
    }
    stories.append(story)
    save_stories(stories)
    return {"message": "Story saved", "story": story}


@app.get("/api/stories")
def list_stories():
    """List all saved stories."""
    stories = load_stories()
    # Return newest first
    stories.sort(key=lambda s: s.get("created_at", ""), reverse=True)
    return {"stories": stories}


@app.delete("/api/stories/{story_id}")
def delete_story(story_id: str):
    """Delete a saved story."""
    stories = load_stories()
    filtered = [s for s in stories if s["id"] != story_id]
    if len(filtered) == len(stories):
        raise HTTPException(status_code=404, detail="Story not found")
    save_stories(filtered)
    return {"message": "Story deleted"}
