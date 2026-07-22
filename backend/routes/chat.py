from flask import Blueprint, request

from services.embedding_service import generate_embeddings
from services.vector_store import VectorStore
from services.gemini_service import ask_gemini

chat_bp = Blueprint("chat", __name__)

vector_store = VectorStore()


@chat_bp.route("/chat", methods=["POST"])
def chat():

    data = request.json

    question = data["question"]

    query_embedding = generate_embeddings([question])[0]

    results = vector_store.search(query_embedding)

    context = "\n\n".join(
        item["chunk"] for item in results
    )

    answer = ask_gemini(context, question)

    return {
        "answer": answer,
        "sources": [
            item["chunk_id"] for item in results
        ]
    }