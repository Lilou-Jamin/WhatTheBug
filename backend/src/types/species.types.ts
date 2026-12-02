import type {
    Species
} from "./prediction.types.js";

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface SpeciesListResponse {
    items: Species[];
    pagination: Pagination;
}

export interface SpeciesFilters {
    orders: string[];
    families: string[];
}