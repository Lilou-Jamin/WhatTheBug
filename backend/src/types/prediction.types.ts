export interface Prediction {
    id: number;
    scientificName: string;
    commonName: string;
    score: number;
}

export interface PredictionResponse {
    model: string;
    candidateCount: number;
    predictions: Prediction[];
}

export interface AIHealthResponse {
    status: string;
    service: string;
    model: string;
    device: string;
    speciesCount: number;
}