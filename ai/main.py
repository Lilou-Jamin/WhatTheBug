from contextlib import asynccontextmanager
from io import BytesIO

from fastapi import FastAPI, UploadFile, File, HTTPException
from PIL import Image, UnidentifiedImageError

from services.classifier import InsectClassifier
from routes.species import router as species_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.classifier = InsectClassifier()
    yield


app = FastAPI(
    title="WhatTheBug AI",
    description="Microservice d'identification des insectes",
    version="1.0.0",
    lifespan=lifespan
)

app.include_router(species_router)

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "WhatTheBug AI",
        "model": "BioCLIP 2",
        "device": app.state.classifier.device,
        "speciesCount": len(app.state.classifier.species)
    }


@app.post("/predict")
def predict(file: UploadFile = File(...)):

    allowed_types = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=415,
            detail="Format d'image non supporté"
        )

    max_size = 10 * 1024 * 1024

    content = file.file.read(max_size + 1)

    if len(content) > max_size:
        raise HTTPException(
            status_code=413,
            detail="Image trop volumineuse (10 Mo maximum)"
        )

    try:
        with Image.open(BytesIO(content)) as image:
            result = app.state.classifier.predict(image)

    except (
        UnidentifiedImageError,
        Image.DecompressionBombError,
        OSError
    ):
        raise HTTPException(
            status_code=400,
            detail="Image invalide"
        )

    return {
        "model": "BioCLIP 2",
        "candidateCount": len(app.state.classifier.species),
        **result
    }