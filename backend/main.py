from fastapi import FastAPI

app = FastAPI(title="CampusCycle API")

@app.get("/health")
def health():
    return {"status": "ok"}