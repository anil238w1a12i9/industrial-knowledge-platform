from sentence_transformers import SentenceTransformer

# Load the model only once when the application starts
model = SentenceTransformer("all-MiniLM-L6-v2")


def generate_embeddings(chunks):
    """
    Converts a list of text chunks into embeddings.
    """
    embeddings = model.encode(chunks)

    return embeddings