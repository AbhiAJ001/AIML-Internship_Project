# 🏰 AI Dungeon Story Generator

An interactive AI-powered storytelling platform that lets you craft immersive fantasy stories using generative language models. Enter a prompt, choose a genre, and watch as AI crafts multiple story continuations for you to explore.

![Home Page](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css) ![GPT-2](https://img.shields.io/badge/GPT--2-HuggingFace-yellow?style=flat-square&logo=huggingface)

## ✨ Features

- **🎭 Multiple Genres** — Fantasy, Sci-Fi, Mystery, Horror
- **📝 Prompt-Based Generation** — Enter any starting prompt
- **🔀 3 Story Continuations** — Choose your favorite narrative path
- **🔄 Continue & Extend** — Build stories one chapter at a time
- **🌡️ Temperature Control** — Adjust creativity vs coherence
- **💾 Save Stories** — Store favorites for later
- **📥 Export as TXT** — Download stories to share
- **🌑 Dark Fantasy UI** — Immersive dark theme with animations

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | Next.js 14, React 18, TypeScript    |
| Styling    | Tailwind CSS 3, Framer Motion       |
| Backend    | Python, FastAPI                     |
| AI Model   | GPT-2 via Hugging Face Inference API|
| Icons      | Lucide React                        |

## 📦 Project Structure

```
├── frontend/               # Next.js app
│   ├── src/app/
│   │   ├── page.tsx         # Home page
│   │   ├── generator/       # Story Generator
│   │   ├── saved/           # Saved Stories
│   │   └── about/           # About page
│   └── src/components/      # Navbar, Footer, StoryCard
├── backend/
│   ├── main.py              # FastAPI server + HF API
│   ├── requirements.txt     # Python deps
│   └── .env.example         # API token template
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- Hugging Face API token (optional — fallback stories included)

### Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Optional: Add your HF token for live GPT-2 generation
cp .env.example .env
# Edit .env with your token

uvicorn main:app --reload --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start creating stories!

## 🎮 User Journey

1. **Land** on the homepage → Click "Start Generating"
2. **Enter** a starting prompt
3. **Choose** a genre (Fantasy, Sci-Fi, Mystery, Horror)
4. **Generate** → View 3 unique story continuations
5. **Select** your favorite → Click "Continue Story"
6. **Save** or **Download** your finished story

## 📸 Screenshots

### Home Page
Dark fantasy hero section with animated gradient background and call-to-action.

### Story Generator
Two-panel layout with controls on the left and generated story continuations on the right.

### Saved Stories
Card grid with genre badges, search functionality, and download/delete actions.

## 🔧 API Endpoints

| Method   | Endpoint             | Description                    |
|----------|----------------------|--------------------------------|
| `POST`   | `/api/generate`      | Generate 3 story continuations |
| `POST`   | `/api/continue`      | Continue an existing story     |
| `POST`   | `/api/save`          | Save a story                   |
| `GET`    | `/api/stories`       | List all saved stories         |
| `DELETE` | `/api/stories/{id}`  | Delete a saved story           |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using AI
