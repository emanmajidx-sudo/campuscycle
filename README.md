# CampusCycle

Bike-sharing demand analytics: EDA, machine learning, a RAG assistant, React and FastAPI.

- Live app: https://campuscycle-web.onrender.com
- API docs: https://campuscycle-api.onrender.com/docs

The free backend sleeps when idle, so the first request can take about a minute.

## Features
KPI dashboard with filters, searchable data table, EDA charts, demand prediction and an AI assistant with sources.

## Tech stack
React (Vite), Recharts, FastAPI, pandas, scikit-learn, LangChain, FAISS, FastEmbed, Groq, Docker, Render.

## Architecture
React static site -> FastAPI (Docker) -> saved model, CSV data, FAISS index -> Groq LLM

## Data
[Kaggle Bike Sharing Demand](https://www.kaggle.com/c/bike-sharing-demand), `train.csv`: 10,886 hourly rows, 2011-2012.

## Methodology
Time features from the timestamp, humidity zeros replaced with the training median, weather 4 merged into 3,
casual and registered excluded (leakage), chronological 80/20 split.

## Results
| Model | MAE | RMSE | R2 |
|---|---|---|---|
| Naive (training mean) | 176.58 | 233.93 | -0.156 |
| Linear Regression | 98.09 | 131.01 | 0.637 |

Errors are largest at 8:00, 17:00 and 18:00.

![Error by hour](docs/plot_error_by_hour.png)

## Run locally
Download `train.csv` from Kaggle into `data/raw/` (only needed to retrain).

Backend:

    python -m venv .venv
    .venv\Scripts\activate
    pip install -r backend/requirements.txt
    cd backend
    uvicorn main:app --reload

Frontend (second terminal):

    cd frontend
    npm install
    npm run dev

Environment variables: `GROQ_API_KEY`, `FRONTEND_URL` (backend) and `VITE_API_URL` (frontend).

## Screenshots
![Overview](docs/screenshot_overview.png)
![Insights](docs/screenshot_insights.png)
![Assistant](docs/screenshot_assistant.png)
