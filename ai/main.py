from fastapi import FastAPI

app = FastAPI(
    title="WhatTheBug AI",
    description="Microservice d'identification des insectes",
    version="1.0.0"
)


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "WhatTheBug AI"
    }