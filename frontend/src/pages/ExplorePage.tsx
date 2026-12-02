import {
    Search,
    SlidersHorizontal,
    Bug,
    LoaderCircle,
    RotateCcw,
    AlertCircle
} from "lucide-react";

import { useSpecies } from "../hooks/useSpecies";

import CatalogCard from
    "../components/catalog/CatalogCard";

import Pagination from
    "../components/catalog/Pagination";

export default function ExplorePage() {

    const {
        query,
        data,
        filters,
        loading,
        error,
        filterError,
        updateQuery,
        resetFilters,
        retry
    } = useSpecies();

    const inputClass =
        "w-full rounded-xl border border-forest-100 " +
        "bg-white px-4 py-3 text-sm outline-none " +
        "focus:border-forest-500";

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">

            {/* En-tête */}

            <div className="mb-10">

                <div className="mb-4 inline-flex items-center
                                gap-2 rounded-full bg-forest-100
                                px-4 py-2 text-sm text-forest-700">

                    <Bug size={16} />

                    Catalogue des insectes

                </div>

                <h1 className="text-4xl font-bold
                               tracking-tight md:text-5xl">
                    Explorez la biodiversité
                </h1>

                <p className="mt-4 max-w-2xl
                              leading-relaxed text-gray-600">
                    Découvrez les espèces présentes dans
                    notre catalogue et explorez leur
                    classification taxonomique.
                </p>

            </div>

            {/* Recherche et filtres */}

            <div className="mb-8 space-y-4 rounded-2xl
                            border border-forest-100
                            bg-white p-5">

                <div className="relative">

                    <Search
                        size={20}
                        className="absolute left-4 top-1/2
                                   -translate-y-1/2
                                   text-gray-400"
                    />

                    <input
                        type="search"
                        value={query.search}
                        maxLength={100}
                        onChange={(event) => updateQuery({
                            search: event.target.value
                        })}
                        placeholder="Rechercher un insecte..."
                        aria-label="Rechercher un insecte"
                        className={`${inputClass} pl-12`}
                    />

                </div>

                <div className="flex items-center gap-2
                                text-sm font-medium">

                    <SlidersHorizontal size={18} />

                    Filtres

                </div>

                <div className="grid gap-3 md:grid-cols-3">

                    <select
                        value={query.order}
                        onChange={(event) => updateQuery({
                            order: event.target.value,
                            family: ""
                        })}
                        aria-label="Filtrer par ordre"
                        className={inputClass}
                    >

                        <option value="">
                            Tous les ordres
                        </option>

                        {filters.orders.map((order) => (

                            <option key={order} value={order}>
                                {order}
                            </option>

                        ))}

                    </select>

                    <select
                        value={query.family}
                        onChange={(event) => updateQuery({
                            family: event.target.value
                        })}
                        aria-label="Filtrer par famille"
                        className={inputClass}
                    >

                        <option value="">
                            Toutes les familles
                        </option>

                        {filters.families.map((family) => (

                            <option key={family} value={family}>
                                {family}
                            </option>

                        ))}

                    </select>

                    <select
                        value={query.sort}
                        onChange={(event) => updateQuery({
                            sort: event.target.value === "observations"
                                ? "observations"
                                : "name"
                        })}
                        aria-label="Trier les espèces"
                        className={inputClass}
                    >

                        <option value="name">
                            Ordre alphabétique
                        </option>

                        <option value="observations">
                            Les plus observés
                        </option>

                    </select>

                </div>

                <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center
                               gap-2 text-sm text-forest-700
                               hover:underline"
                >
                    <RotateCcw size={16} />
                    Réinitialiser les filtres
                </button>

                {filterError && (

                    <p role="alert" className="text-sm text-red-600">
                        {filterError}

                        <button
                            type="button"
                            onClick={retry}
                            className="ml-2 underline"
                        >
                            Réessayer
                        </button>
                    </p>

                )}

            </div>

            {/* Chargement */}

            {loading && (

                <div
                    role="status"
                    className="flex flex-col items-center
                               gap-4 py-20"
                >

                    <LoaderCircle
                        size={40}
                        className="animate-spin text-forest-500"
                    />

                    <p className="text-gray-500">
                        Chargement des espèces...
                    </p>

                </div>

            )}

            {/* Erreur */}

            {!loading && error && (

                <div
                    role="alert"
                    className="rounded-2xl border
                               border-red-200 bg-red-50
                               p-8 text-center text-red-700"
                >

                    <AlertCircle
                        size={32}
                        className="mx-auto mb-4"
                    />

                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={retry}
                        className="mt-4 font-medium underline"
                    >
                        Réessayer
                    </button>

                </div>

            )}

            {/* Résultats */}

            {!loading && !error && data && (

                <>

                    <p className="mb-6 text-sm text-gray-500">

                        {data.pagination.total} espèce(s)
                        trouvée(s)

                    </p>

                    {data.items.length > 0 ? (

                        <div className="grid gap-6
                                        sm:grid-cols-2
                                        lg:grid-cols-3
                                        xl:grid-cols-4">

                            {data.items.map((species) => (

                                <CatalogCard
                                    key={species.id}
                                    species={species}
                                />

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-2xl border
                                        border-forest-100
                                        bg-white py-16 text-center">

                            <Bug
                                size={48}
                                className="mx-auto mb-4
                                           text-forest-300"
                            />

                            <h2 className="text-xl font-bold">
                                Aucun insecte trouvé
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Essayez de modifier votre recherche.
                            </p>

                        </div>

                    )}

                    <div className="mt-10">

                        <Pagination
                            page={data.pagination.page}
                            totalPages={data.pagination.totalPages}
                            onPageChange={(page) => {

                                updateQuery({ page });

                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth"
                                });
                            }}
                        />

                    </div>

                </>

            )}

        </section>
    );
}