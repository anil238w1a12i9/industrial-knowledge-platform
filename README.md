# 🏭 Industrial Knowledge Intelligence Platform

An AI-powered platform that enables users to interact with industrial documents using Natural Language Processing (NLP) and Retrieval-Augmented Generation (RAG). Users can upload PDF manuals, SOPs, maintenance guides, and technical documents, then ask questions in natural language to receive accurate, context-aware answers.

---

## 🚀 Features

- 📄 Upload industrial PDF documents
- 🤖 AI-powered question answering using Google Gemini
- 🔍 Semantic search with FAISS vector database
- 🧠 Sentence embeddings using Sentence Transformers
- 💬 Interactive chat interface
- 📚 Displays relevant source chunks for transparency
- ⚡ Fast and responsive React frontend
- 🌐 Flask REST API backend

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Flask
- Flask-CORS
- PyPDF
- FAISS
- Sentence Transformers
- Google Gemini API

---

## 📂 Project Structure

```
industrial-knowledge-platform/
│
├── backend/
│   ├── app.py
│   ├── uploads/
│   ├── vector_store/
│   ├── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/industrial-knowledge-platform.git

cd industrial-knowledge-platform
```

---

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate virtual environment

Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run Flask

```bash
python app.py
```

Backend runs on

```
http://127.0.0.1:5000
```

---

### 3. Frontend Setup

Open another terminal

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```
GEMINI_API_KEY=YOUR_API_KEY
```

---

## 📌 API Endpoints

### Upload PDF

```
POST /upload
```

Uploads and processes a PDF document.

---

### Chat with Document

```
POST /chat
```

Returns AI-generated answers based on the uploaded PDF.

---

## 🧠 Workflow

1. Upload an industrial PDF.
2. Extract text from the document.
3. Split text into chunks.
4. Generate sentence embeddings.
5. Store embeddings in FAISS.
6. Retrieve relevant chunks based on user queries.
7. Send retrieved context to Gemini.
8. Return an AI-generated response with source references.

---

## 🎯 Applications

- Industrial Maintenance
- Equipment Manuals
- Standard Operating Procedures (SOPs)
- Safety Documentation
- Manufacturing Knowledge Base
- Technical Documentation

---

## 📸 Screenshots

Add screenshots of your application here after deployment.

Example:

- Home Page
- Upload PDF
- Chat Interface
- AI Response

---

## 👨‍💻 Future Enhancements

- Multi-document support
- User authentication
- Chat history
- PDF preview
- Voice-based queries
- Document summarization
- Dark mode
- Multi-language support

---

## 👥 Team

ET AI Hackathon 2026

Project: **Industrial Knowledge Intelligence Platform**

---

## 📄 License

This project is developed for educational and hackathon purposes.