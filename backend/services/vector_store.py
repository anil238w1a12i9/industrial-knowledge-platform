import faiss
import numpy as np
import pickle
import os

INDEX_PATH = "vector_db/index.faiss"
CHUNK_PATH = "vector_db/chunks.pkl"


class VectorStore:

    def __init__(self, dimension=384):

        os.makedirs("vector_db", exist_ok=True)

        try:
            self.index = faiss.read_index(INDEX_PATH)

            with open(CHUNK_PATH, "rb") as f:
                self.chunks = pickle.load(f)

        except Exception:
            self.index = faiss.IndexFlatL2(dimension)
            self.chunks = []

    def add_embeddings(self, embeddings, chunks):

        embeddings = np.array(embeddings).astype("float32")

        self.index.add(embeddings)

        self.chunks.extend(chunks)

        faiss.write_index(self.index, INDEX_PATH)

        with open(CHUNK_PATH, "wb") as f:
            pickle.dump(self.chunks, f)

    def search(self, query_embedding, k=3):

        distances, indices = self.index.search(
            np.array([query_embedding]).astype("float32"),
            k
        )

        results = []

        for idx in indices[0]:
            if idx != -1:
                results.append({
                    "chunk": self.chunks[idx],
                    "chunk_id": idx
            })

        return results