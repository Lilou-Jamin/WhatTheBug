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
    image?: SpeciesImage | null;
}

export type IdentificationStatus =
    | "identified"
    | "uncertain"
    | "unknown"
    | "not_insect";

export interface Prediction extends Species {
    score: number;
    similarity: number;
}

export interface CategoryScore {
    name: string;
    score: number;
}

export interface ImageValidation {
    isInsect: boolean;
    category: string;
    insectScore: number;
    categories: CategoryScore[];
}

export interface IdentificationMetrics {
    bestScore: number;
    bestSimilarity: number;
    scoreMargin: number;
}

export interface PredictionResponse {
    model: string;
    candidateCount: number;

    status: IdentificationStatus;
    message: string;

    validation: ImageValidation;
    metrics: IdentificationMetrics | null;

    predictions: Prediction[];
}

export interface AIHealthResponse {
    status: string;
    service: string;
    model: string;
    device: string;
    speciesCount: number;
}

export interface SpeciesImage {
    url: string;
    license: string;
    creator?: string | null;
    rightsHolder?: string | null;
    source: string;
}