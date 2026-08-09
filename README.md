# CodeSync

**A real-time collaborative coding platform for pair programming, technical interviews, and coding practice.**

CodeSync lets multiple people write, run, and discuss code together in the same room — live cursors, synced multi-file editing, in-room chat, version history, and an AI assistant, all built on a MERN + Socket.IO stack.

---

## ✨ Features

- **Authentication** — Register/login with JWT access + refresh tokens, protected routes.
- **Rooms** — Create or join a room by code; see who's currently online.
- **Multi-file editor** — Monaco-based editor with a real file tree (create, rename, delete), syntax highlighting, and language auto-detection per file extension.
- **Real-time collaboration** — Live code sync and colored live cursors (with name labels) across every connected client, powered by Socket.IO.
- **Code execution** — Run C++, C, Python, Java, and JavaScript directly from the browser, with custom stdin input, compiler/runtime error reporting, and execution timeouts to guard against infinite loops.
- **Chat** — Persistent, room-scoped chat; history loads for anyone who joins later.
- **AI Assistant** — Explain code, find bugs, suggest optimizations, or generate test cases for the active file, using either **Anthropic Claude** or **Google Gemini** (switchable per request).
- **Version history** — Save named snapshots of any file and restore them at any time; restores sync live to the whole room.

---

## 🛠 Tech Stack

**Frontend:** React (Vite), Monaco Editor, Socket.IO Client, React Router, Axios, Tailwind CSS

**Backend:** Node.js, Express 5, Socket.IO, Mongoose (MongoDB), JWT, bcrypt

**Code execution:** Node.js `child_process` invoking local `g++`/`gcc`, `python3`, `javac`/`java`, and `node`

**AI:** Anthropic API and Google Gemini API (server-side, configurable via environment variables)

---

## 📐 Architecture

```
React Frontend
      │
      ├── REST (Axios) ──► Express API ──► MongoDB
      │                         │
      └── WebSocket ──► Socket.IO ──► child_process (compilers)
                              │
                       Anthropic / Gemini API
```

REST endpoints are the source of truth for persistence (users, rooms, files, chat, versions). Socket.IO events are used purely for real-time propagation — code changes, cursor positions, chat messages, and file-tree updates all broadcast to everyone else in the room, while the actual data is saved via the REST layer so nothing is lost on refresh.

### MongoDB Collections
`Users` · `Rooms` · `Files` · `Chats` · `Versions`

---

## 📂 Project Structure

```
CodeSync/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic (compiler, AI, files, chat, versions)
│   │   ├── sockets/         # Socket.IO event handlers
│   │   ├── middleware/      # Auth middleware
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/      # Editor, chat, AI, sidebar, version history UI
    │   ├── context/         # React context providers (Files, Editor, Chat, Participants)
    │   ├── hooks/            # useSocket, useAuth, useDebounce
    │   ├── pages/            # Login, Register, Dashboard, Room
    │   ├── services/         # Axios API wrappers
    │   └── socket/            # Socket.IO client singleton
    └── ...
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- For code execution, whichever toolchains you want to support, installed and on your `PATH`:
  - `g++` / `gcc` (C++/C)
  - `python3`
  - a JDK (`javac` + `java`)
  - `node`
- An API key from [Anthropic](https://console.anthropic.com) and/or [Google AI Studio](https://aistudio.google.com/app/apikey) for the AI Assistant (optional — the rest of the app works without one)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/CodeSync.git
cd CodeSync
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Fill in `.env`:
```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/codesync

JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_REFRESH_EXPIRES_IN=7d

AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-sonnet-4-6
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.6-flash
```
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`, talking to the backend at `http://localhost:5000`.

---

## 🔌 API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Create an account |
| POST | `/api/v1/auth/login` | Log in, receive access/refresh tokens |
| POST | `/api/v1/rooms/create` | Create a new room |
| POST | `/api/v1/rooms/join` | Join an existing room by code |
| GET | `/api/v1/files/:roomCode` | List (or auto-create default) files for a room |
| POST | `/api/v1/files/:roomCode` | Create a new file |
| GET | `/api/v1/chat/:roomCode` | Load chat history for a room |
| POST | `/api/v1/execute` | Compile and run code (C++/C/Python/Java/JS) |
| POST | `/api/v1/ai` | Ask the AI assistant (explain/bugs/optimize/testcases/ask) |
| GET/POST | `/api/v1/versions/:fileId` | List / save version snapshots |
| POST | `/api/v1/versions/restore/:versionId` | Restore a snapshot |

Real-time events (Socket.IO): `join-room`, `code-change`, `cursor-move`, `chat-message`, `file-created`, `file-deleted`, `file-renamed`, `participants-updated`.

---

## ⚠️ Known Limitations

- **No collaborative-editing conflict resolution.** Sync is last-write-wins; there's no operational transform / CRDT layer, so two people editing the *exact same character range* at the *exact same instant* can overwrite each other. Full OT/CRDT support (à la Google Docs) was intentionally out of scope.
- **Code execution is not sandboxed.** It runs directly via `child_process` on the host machine. Fine for local development and interview prep; would need containerized isolation (Docker, gVisor, etc.) before any public-facing deployment.
- **Participants list reflects live connections only** — there's no persisted room-membership list, so it always starts empty and fills in as people actually connect.

---

## 🗺 Possible Future Improvements
- Operational Transform / CRDT-based conflict-free editing
- Sandboxed, containerized code execution for safe public deployment
- Voice/video chat alongside text chat
- Syntax-aware AI context (send only relevant code sections instead of the whole file)

---

## 📄 License
MIT
