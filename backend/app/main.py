
from fastapi import FastAPI

app = FastAPI(
    title="TruthLens AI",
    description="Adaptive Multilayer Digital Media Trust Intelligence Platform",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to TruthLens AI",
        "status": "Backend is running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "TruthLens AI"
    }

