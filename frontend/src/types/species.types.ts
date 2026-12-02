import type {
    Species
} from "./identification.types";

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

export interface SpeciesQuery {
    search: string;
    order: string;
    family: string;
    sort: "name" | "observations";
    page: number;
    limit: number;
}