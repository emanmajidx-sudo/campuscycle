import os
from functools import lru_cache
from pathlib import Path

import pandas as pd
import requests
from dotenv import load_dotenv
from fastapi import APIRouter
from pydantic import BaseModel, Field
from langchain_community.vectorstores import FAISS
from rag.embedder import Embedder

load_dotenv()
router = APIRouter()
BASE = Path(__file__).parent
UNKNOWN = "I don't know based on the project documents."

@lru_cache
def get_store():
    index = BASE / "rag" / "index"
    return FAISS.load_local(str(index), Embedder(), allow_dangerous_deserialization=True)

@lru_cache
def data_facts():
    df = pd.read_csv(BASE / "data" / "bike.csv")
    totals = df.groupby("year")["count"].sum()
    peak = df.groupby("hour")["count"].mean().idxmax()
    years = ", ".join(f"{year}: {total}" for year, total in totals.items())
    return f"Total rentals in the dataset: {df['count'].sum()}. By year: {years}. Peak hour: {peak}:00."

def source_link(name):
    text = (BASE / "rag" / "documents" / name).read_text(encoding="utf-8", errors="ignore")
    for line in text.splitlines():
        if line.startswith("Source:"):
            return line.removeprefix("Source:").strip()
    return ""

def ask_llm(question, context):
    response = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={"Authorization": f"Bearer {os.environ['GROQ_API_KEY']}"},
        json={
            "model": os.getenv("GROQ_MODEL", "openai/gpt-oss-20b"),
            "temperature": 0.2,
            "messages": [
                {"role": "system", "content": (
                    "Answer only from the context, in at most 4 sentences of plain text. "
                    f"If the context does not contain the answer, reply exactly: {UNKNOWN}")},
                {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {question}"},
            ],
        },
        timeout=30,
    )
    response.raise_for_status()
    return response.json()["choices"][0]["message"]["content"].strip()

class Question(BaseModel):
    question: str = Field(min_length=1, max_length=300)

@router.post("/chat")
def chat(q: Question):
    found = get_store().similarity_search(q.question, k=3)
    passages = "\n\n".join(d.page_content for d in found)
    names = dict.fromkeys(d.metadata["source"] for d in found)
    sources = [{"source": name, "url": source_link(name)} for name in names]
    try:
        answer = ask_llm(q.question, f"{data_facts()}\n\n{passages}")
    except Exception as error:
        print("LLM error:", error)
        return {"answer": "(AI answer unavailable, showing matching text)\n\n" + passages, "sources": sources}
    if UNKNOWN in answer:
        sources = []
    return {"answer": answer, "sources": sources}
