# Pi Intelligence

Pi Intelligence is a full-stack AI chat application that lets users chat with Gemini, save conversations as threads, and revisit previous chats from a sidebar. The app combines a React + Vite frontend with an Express + MongoDB backend.

## ✨ Features

- Real-time chat experience with Gemini AI
- Persistent chat threads stored in MongoDB
- Sidebar-based thread history and thread switching
- New chat creation and thread deletion
- Markdown-friendly AI responses with syntax highlighting support
- Responsive modern UI built with React

## 🧠 Tech Stack

### Frontend
- React
- Vite
- React Markdown
- React Spinners
- UUID
- CSS

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv
- CORS
- Google Gemini API integration

## 📁 Project Structure

```text
GPT/
├── Backend/
│   ├── models/
│   │   └── Thread.models.js
│   ├── routes/
│   │   └── chat.routes.js
│   ├── utils/
│   │   └── gemini.utils.js
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Chat.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── MyContext.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
```

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally or a MongoDB Atlas connection string
- A Gemini API key from Google AI Studio

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd GPT
```

### 2. Install dependencies

#### Backend

```bash
cd Backend
npm install
```

#### Frontend

```bash
cd ../Frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the Backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

## ▶️ Run the Application

### Start the backend

```bash
cd Backend
node server.js
```

The backend will start on:

```text
http://localhost:8080
```

### Start the frontend

```bash
cd Frontend
npm run dev
```

The frontend will open on the Vite development server, usually at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

The backend exposes the following routes under `/api`:

- `POST /api/chat` — Send a message and receive a Gemini response
- `GET /api/thread` — Fetch all saved threads
- `GET /api/thread/:threadId` — Fetch messages for a specific thread
- `DELETE /api/thread/:threadId` — Delete a thread
- `POST /api/test` — Simple test endpoint for database validation

### Example request

```bash
curl -X POST http://localhost:8080/api/chat \
  -H "Content-Type: application/json" \
  -d '{"threadId":"example-thread","message":"Hello AI"}'
```

## 🗄️ Database Model

Threads are stored in MongoDB using the following structure:

- `threadId` — unique identifier for the thread
- `title` — thread title or first message
- `messages` — array of chat messages with `role` and `content`
- `createdAt` / `updatedAt` — timestamps

## 🛠️ How It Works

1. The user enters a prompt in the React frontend.
2. The frontend sends the message to the backend at `/api/chat`.
3. The backend forwards the message to the Gemini API.
4. The AI response is saved into the thread history in MongoDB.
5. The frontend updates the chat UI and thread sidebar.

## 📌 Notes

- The frontend currently targets the backend at `http://localhost:8080`.
- If you want to deploy this app, you will need to update the API base URL and secure your environment variables.
- The backend uses `gemini-2.5-flash-lite` for generation requests.

## 🤝 Contributing

Feel free to contribute by opening issues or submitting pull requests.

## 📄 License

This project is open-source and available under the MIT license.
