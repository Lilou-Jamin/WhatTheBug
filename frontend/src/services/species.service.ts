import type {
    Species
} from "../types/identification.types";

import type {
    SpeciesQuery,
    SpeciesListResponse,
    SpeciesFilters
} from "../types/species.types";

const API_URL =
    import.meta.env.VITE_API_URL
    || "http://localhost:3000/api";

async function request<T>(
    path: string,
    signal?: AbortSignal
): Promise<T> {

    const response = await fetch(
        `${API_URL}${path}`,
        { signal }
    );

    if (!response.ok) {

        const error = await response.json()
            .catch(() => null);

        throw new Error(
            error?.message
            || "Impossible de consulter le catalogue."
        );
    }

    return await response.json() as T;
}

export async function getSpecies(
    query: SpeciesQuery,
    signal?: AbortSignal
): Promise<SpeciesListResponse> {

    const params = new URLSearchParams({
        search: query.search,
        order: query.order,
        family: query.family,
        sort: query.sort,
        page: String(query.page),
        limit: String(query.limit)
    });

    return request<SpeciesListResponse>(
        `/species?${params.toString()}`,
        signal
    );
}

export async function getFilters(
    signal?: AbortSignal
): Promise<SpeciesFilters> {

    return request<SpeciesFilters>(
        "/species/filters",
        signal
    );
}

export async function getSpeciesById(
    id: number,
    signal?: AbortSignal
): Promise<Species> {

    return request<Species>(
        `/species/${id}`,
        signal
    );
}