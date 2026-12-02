import {
    useState,
    useEffect
} from "react";

import {
    getSpecies,
    getFilters
} from "../services/species.service";

import type {
    SpeciesQuery,
    SpeciesListResponse,
    SpeciesFilters
} from "../types/species.types";

const INITIAL_QUERY: SpeciesQuery = {
    search: "",
    order: "",
    family: "",
    sort: "name",
    page: 1,
    limit: 12
};

export function useSpecies() {

    const [query, setQuery] =
        useState<SpeciesQuery>(INITIAL_QUERY);

    const [data, setData] =
        useState<SpeciesListResponse | null>(null);

    const [filters, setFilters] =
        useState<SpeciesFilters>({
            orders: [],
            families: []
        });

    const [loading, setLoading] = useState(true);

    const [error, setError] =
        useState<string | null>(null);

    const [filterError, setFilterError] =
        useState<string | null>(null);

    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {

        const controller = new AbortController();

        getFilters(controller.signal)
            .then((result) => {
                if (!controller.signal.aborted) {
                    setFilters(result);
                    setFilterError(null);
                }
            })
            .catch(() => {

                if (!controller.signal.aborted) {
                    setFilterError(
                        "Impossible de charger les filtres."
                    );
                }
            });

        return () => controller.abort();

    }, [retryCount]);

    useEffect(() => {

        const controller = new AbortController();

        const timeout = window.setTimeout(async () => {

            setLoading(true);
            setError(null);

            try {

                const result = await getSpecies(
                    query,
                    controller.signal
                );

                if (!controller.signal.aborted) {
                    setData(result);
                }

            } catch (error) {

                if (!controller.signal.aborted) {

                    setError(
                        error instanceof Error
                            ? error.message
                            : "Une erreur est survenue."
                    );
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }

        }, 350);

        return () => {

            window.clearTimeout(timeout);

            controller.abort();
        };

    }, [query, retryCount]);

    function updateQuery(
        changes: Partial<SpeciesQuery>
    ) {

        setLoading(true);

        setQuery((previous) => ({
            ...previous,
            ...changes,
            page: changes.page ?? 1
        }));
    }

    function resetFilters() {

        setLoading(true);

        setQuery({ ...INITIAL_QUERY });
    }

    function retry() {

        setLoading(true);

        setRetryCount((previous) => previous + 1);
    }

    return {
        query,
        data,
        filters,
        loading,
        error,
        filterError,
        updateQuery,
        resetFilters,
        retry
    };
}