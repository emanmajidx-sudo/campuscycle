from functools import lru_cache
from pathlib import Path
from fastapi import APIRouter
from pydantic import BaseModel
from langchain_community.vectorstores import FAISS
from rag.embedder import Embedder

router = APIRouter()

@lru_cache
def get_store():
    index = Path(__file__).parent / "rag" / "index"
    return FAISS.load_local(str(index), Embedder(), allow_dangerous_deserialization=True)

class Question(BaseModel):
    question: str

@router.post("/chat")
def chat(q: Question):
    found = get_store().similarity_search(q.question, k=3)
    return {
        "answer": "\n\n".join(d.page_content for d in found),
        "sources": [d.metadata for d in found],
    }