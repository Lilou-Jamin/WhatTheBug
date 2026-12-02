import { AIServiceError } from "./ai.service.js";

import type {
    Species
} from "../types/prediction.types.js";

import type {
    SpeciesListResponse,
    SpeciesFilters
} from "../types/species.types.js";

class SpeciesService {

    private get baseUrl(): string {

        return process.env.AI_SERVICE_URL
            || "http://127.0.0.1:8000";
    }

    private async request<T>(
        path: string
    ): Promise<T> {

        try {

            const response = await fetch(
                `${this.baseUrl}${path}`,
                {
                    signal: AbortSignal.timeout(10000)
                }
            );

            if (!response.ok) {

                const status = [400, 404, 422].includes(
                    response.status
                )
                    ? response.status
                    : 502;

                throw new AIServiceError(
                    status === 404
                        ? "Espèce introuvable."
                        : "Impossible de consulter le catalogue.",
                    status
                );
            }

            return await response.json() as T;

        } catch (error) {

            if (error instanceof AIServiceError) {
                throw error;
            }

            if (
                error instanceof Error &&
                error.name === "TimeoutError"
            ) {
                throw new AIServiceError(
                    "Le catalogue met trop de temps à répondre.",
                    504
                );
            }

            throw new AIServiceError(
                "Le service catalogue est indisponible.",
                503
            );
        }
    }

    async getSpecies(
        params: URLSearchParams
    ): Promise<SpeciesListResponse> {

        return this.request<SpeciesListResponse>(
            `/species?${params.toString()}`
        );
    }

    async getFilters(): Promise<SpeciesFilters> {

        return this.request<SpeciesFilters>(
            "/species/filters"
        );
    }

    async getSpeciesById(
        id: number
    ): Promise<Species> {

        return this.request<Species>(
            `/species/${id}`
        );
    }
}

export const speciesService = new SpeciesService();