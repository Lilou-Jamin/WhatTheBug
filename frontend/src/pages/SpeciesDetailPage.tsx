import {
    useState,
    useEffect
} from "react";

import {
    Link,
    useParams
} from "react-router-dom";

import {
    ArrowLeft,
    ExternalLink,
    LoaderCircle,
    Database
} from "lucide-react";

import SpeciesImage from
    "../components/catalog/SpeciesImage";

import {
    getSpeciesById
} from "../services/species.service";

import type {
    Species
} from "../types/identification.types";

export default function SpeciesDetailPage() {

    const { id } = useParams();

    const [species, setSpecies] =
        useState<Species | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {

        const controller = new AbortController();

        const speciesId = Number(id);

        setLoading(true);
        setError(null);
        setSpecies(null);

        if (
            !Number.isSafeInteger(speciesId)
            || speciesId <= 0
        ) {

            setError("Identifiant invalide.");
            setLoading(false);

            return () => controller.abort();
        }

        getSpeciesById(speciesId, controller.signal)

            .then((result) => {

                if (!controller.signal.aborted) {
                    setSpecies(result);
                }
            })

            .catch((error) => {

                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            })

            .finally(() => {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [id]);

    if (loading) {

        return (
            <div
                role="status"
                className="flex justify-center py-24"
            >
                <LoaderCircle
                    size={40}
                    className="animate-spin text-forest-500"
                />
            </div>
        );
    }

    if (error || !species) {

        return (
            <section className="py-20 text-center">

                <h1 className="text-3xl font-bold">
                    {error || "Espèce introuvable"}
                </h1>

                <Link
                    to="/explore"
                    className="mt-6 inline-block
                               text-forest-700 underline"
                >
                    Retour au catalogue
                </Link>

            </section>
        );
    }

    const taxonomy = [
        { label: "Règne", value: species.kingdom },
        { label: "Embranchement", value: species.phylum },
        { label: "Classe", value: species.class },
        { label: "Ordre", value: species.order },
        { label: "Famille", value: species.family },
        { label: "Genre", value: species.genus },
        { label: "Espèce", value: species.scientificName }
    ].filter((item) => item.value);

    return (
        <section className="mx-auto max-w-6xl px-6 py-12">

            <Link
                to="/explore"
                className="mb-8 inline-flex items-center
                           gap-2 text-sm text-forest-700
                           hover:underline"
            >
                <ArrowLeft size={18} />
                Retour au catalogue
            </Link>

            <div className="grid items-start
                            gap-10 lg:grid-cols-2">

                <div className="overflow-hidden
                                rounded-3xl bg-white
                                shadow-sm">

                    <SpeciesImage
                        key={species.id}
                        species={species}
                        className="h-80 lg:h-120"
                    />

                </div>

                <div>

                    <span className="inline-block
                                     rounded-full bg-forest-100
                                     px-4 py-2 text-sm
                                     text-forest-700">
                        {species.order || "Insecta"}
                    </span>

                    <h1 className="mt-5 text-4xl
                                   font-bold tracking-tight">
                        {species.commonName}
                    </h1>

                    <p className="mt-3 text-lg
                                  italic text-gray-500">
                        {species.scientificName}
                    </p>

                    {species.occurrenceCount !== undefined && (

                        <div className="mt-6 flex items-center
                                        gap-4 rounded-2xl
                                        bg-white p-5">

                            <Database
                                size={28}
                                className="text-forest-500"
                            />

                            <div>

                                <p className="text-2xl font-bold">
                                    {species.occurrenceCount
                                        .toLocaleString("fr-FR")}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Observations GBIF recensées
                                    lors de la création du catalogue
                                </p>

                            </div>

                        </div>

                    )}

                    {species.gbifKey && (

                        <a
                            href={`https://www.gbif.org/species/${species.gbifKey}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center
                                       gap-2 rounded-xl
                                       bg-forest-700 px-6 py-3
                                       font-medium text-white
                                       hover:bg-forest-900"
                        >
                            Consulter GBIF
                            <ExternalLink size={18} />
                        </a>

                    )}

                </div>

            </div>

            <div className="mt-10 rounded-2xl border
                            border-forest-100 bg-white p-6">

                <h2 className="mb-6 text-2xl font-bold">
                    Classification taxonomique
                </h2>

                <dl className="divide-y divide-forest-100">

                    {taxonomy.map((item) => (

                        <div
                            key={item.label}
                            className="flex flex-wrap
                                       justify-between gap-3 py-4"
                        >

                            <dt className="text-gray-500">
                                {item.label}
                            </dt>

                            <dd className="font-medium">
                                {item.value}
                            </dd>

                        </div>

                    ))}

                </dl>

            </div>

            <p className="mt-6 text-xs text-gray-500">
                Données taxonomiques issues de GBIF.
                Le nombre d'observations ne représente
                pas la population réelle de l'espèce.
            </p>

        </section>
    );
}