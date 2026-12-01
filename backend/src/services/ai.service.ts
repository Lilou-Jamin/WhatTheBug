import type {
    PredictionResponse,
    AIHealthResponse
} from "../types/prediction.types.js";

export class AIServiceError extends Error {
    constructor(
        message: string,
        public readonly statusCode: number
    ) {
        super(message);
        this.name = "AIServiceError";
    }
}

class AIService {

    private get baseUrl(): string {
        return process.env.AI_SERVICE_URL
            || "http://127.0.0.1:8000";
    }

    private get timeout(): number {
        return Number(process.env.AI_TIMEOUT_MS)
            || 120000;
    }

    async predict(
        file: Express.Multer.File
    ): Promise<PredictionResponse> {

        const formData = new FormData();

        const blob = new Blob(
            [new Uint8Array(file.buffer)],
            { type: file.mimetype }
        );

        formData.append(
            "file",
            blob,
            file.originalname
        );

        try {
            const response = await fetch(
                `${this.baseUrl}/predict`,
                {
                    method: "POST",
                    body: formData,
                    signal: AbortSignal.timeout(this.timeout)
                }
            );

            if (!response.ok) {
                const error = await response.json()
                    .catch(() => null);

                const message =
                    typeof error?.detail === "string"
                        ? error.detail
                        : "Erreur du microservice IA";

                throw new AIServiceError(
                    message,
                    [400, 413, 415].includes(response.status)
                        ? response.status
                        : 502
                );
            }

            return await response.json() as PredictionResponse;

        } catch (error) {

            if (error instanceof AIServiceError) {
                throw error;
            }

            if (
                error instanceof Error &&
                error.name === "TimeoutError"
            ) {
                throw new AIServiceError(
                    "Le temps d'analyse maximal a été dépassé",
                    504
                );
            }

            throw new AIServiceError(
                "Le microservice IA est indisponible",
                503
            );
        }
    }

    async health(): Promise<AIHealthResponse> {
        try {
            const response = await fetch(
                `${this.baseUrl}/health`,
                {
                    signal: AbortSignal.timeout(5000)
                }
            );

            if (!response.ok) {
                throw new Error("Service indisponible");
            }

            return await response.json() as AIHealthResponse;

        } catch {
            throw new AIServiceError(
                "Le microservice IA est indisponible",
                503
            );
        }
    }
}

export const aiService = new AIService();