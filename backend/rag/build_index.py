from pathlib import Path
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from embedder import Embedder

BASE = Path(__file__).parent
docs = []
for path in sorted((BASE / "documents").glob("*.txt")):
    text = path.read_text(encoding="utf-8", errors="ignore")
    docs.append(Document(page_content=text, metadata={"source": path.name}))

chunks = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=120).split_documents(docs)
print(len(docs), "documents ->", len(chunks), "chunks")
embeddings = Embedder()
FAISS.from_documents(chunks, embeddings).save_local(str(BASE / "index"))
print("Index saved")