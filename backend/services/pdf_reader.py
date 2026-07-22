from pypdf import PdfReader


def extract_pdf_text(filepath):
    """
    Reads a PDF and returns all text as one string.
    """

    reader = PdfReader(filepath)

    text = ""

    for page in reader.pages:
        page_text = page.extract_text()

        if page_text:
            text += page_text + "\n"

    return text