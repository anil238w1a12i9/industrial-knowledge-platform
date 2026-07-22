from flask import Flask, request
import os
from services.pdf_reader import extract_pdf_text
from services.text_chunker import split_text
from services.embedding_service import generate_embeddings
from services.vector_store import VectorStore
from flask_cors import CORS
from routes.chat import chat_bp
app = Flask(__name__)
CORS(app)
app.register_blueprint(chat_bp)
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER


@app.route("/")
def home():
    return "Industrial Knowledge Intelligence Platform"


@app.route("/upload", methods=["POST"])
def upload_file():

    if "file" not in request.files:
        return {"message": "No file uploaded"}, 400

    file = request.files["file"]

    if file.filename == "":
        return {"message": "No file selected"}, 400

    filepath = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)

    file.save(filepath)
    pdf_text = extract_pdf_text(filepath)
    embeddings = generate_embeddings(chunks)
    vector_store = VectorStore()
    vector_store.add_embeddings(embeddings, chunks)
    return {
    "message": "File uploaded successfully",
    "filename": file.filename,
    "total_chunks": len(chunks),
    "embedding_dimension": len(embeddings[0]),
    "vectors_stored": vector_store.index.ntotal
    }


if __name__ == "__main__":
    app.run(debug=True)