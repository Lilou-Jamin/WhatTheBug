export interface Species {
    id: number;
    gbifKey?: number;
    scientificName: string;
    commonName: string;

    kingdom?: string | null;
    phylum?: string | null;
    class?: string | null;
    order?: string | null;
    family?: string | null;
    genus?: string | null;

    occurrenceCount?: number;
}

export interface Prediction extends Species {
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