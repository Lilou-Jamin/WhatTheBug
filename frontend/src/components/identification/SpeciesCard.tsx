import {
    Bug,
    ExternalLink
} from "lucide-react";

import type {
    Prediction
} from "../../types/identification.types";

import { Link } from "react-router-dom";

import SpeciesImage from "../catalog/SpeciesImage";

interface SpeciesCardProps {
    prediction: Prediction;
    rank: number;
    highlighted?: boolean;
}

export default function SpeciesCard({
    prediction,
    rank,
    highlighted = false
}: SpeciesCardProps) {

    const taxonomy = [
        { label: "Règne", value: prediction.kingdom },
        { label: "Embranchement", value: prediction.phylum },
        { label: "Classe", value: prediction.class },
        { label: "Ordre", value: prediction.order },
        { label: "Famille", value: prediction.family },
        { label: "Genre", value: prediction.genus }
    ].filter((item) => item.value);

    return (
        <article className={`
            rounded-2xl border bg-white p-6

            ${highlighted
                ? "border-forest-500 shadow-sm"
                : "border-gray-200"
            }
        `}>

            <div className="flex items-start gap-4">

                <div className="rounded-xl bg-forest-100
                                p-3 text-forest-700">
                    <Bug size={28} />
                </div>

                <div className="min-w-0 flex-1">

                    <p className="text-xs font-medium
                                  text-forest-500">
                        Proposition n°{rank}
                    </p>

                    <h3 className="mt-1 text-xl font-bold">
                        {prediction.commonName}
                    </h3>

                    <p className="mt-1 text-sm italic
                                  text-gray-500">
                        {prediction.scientificName}
                    </p>

                </div>

            </div>

            <div className="mt-6">

                {prediction.image && (

                    <div className="mt-5 overflow-hidden rounded-xl">

                        <SpeciesImage
                            species={prediction}
                            className="h-56"
                        />

                        <p className="mt-2 text-xs text-gray-500">
                            Photographie de référence de l'espèce proposée.
                        </p>

                    </div>

                )}

                <div className="mb-2 flex items-center
                                justify-between">

                    <span className="text-sm text-gray-600">
                        Score relatif
                    </span>

                    <span className="text-lg font-bold
                                     text-forest-700">
                        {prediction.score.toFixed(1)} %
                    </span>

                </div>

                <div
                    role="meter"
                    aria-label="Score relatif de prédiction"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={prediction.score}
                    className="h-2 overflow-hidden
                               rounded-full bg-forest-100"
                >

                    <div
                        className="h-full rounded-full
                                   bg-forest-500"
                        style={{
                            width: `${Math.min(
                                100,
                                Math.max(0, prediction.score)
                            )}%`
                        }}
                    />

                </div>

            </div>

            {taxonomy.length > 0 && (

                <div className="mt-6 grid grid-cols-2
                                gap-3 sm:grid-cols-3">

                    {taxonomy.map((item) => (

                        <div
                            key={item.label}
                            className="rounded-lg bg-cream p-3"
                        >

                            <p className="text-xs text-gray-500">
                                {item.label}
                            </p>

                            <p className="mt-1 break-words
                                          text-sm font-medium">
                                {item.value}
                            </p>

                        </div>

                    ))}

                </div>

            )}

            {prediction.gbifKey && (

                <a
                    href={`https://www.gbif.org/species/${prediction.gbifKey}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center
                               gap-2 text-sm font-medium
                               text-forest-700 hover:underline"
                >
                    En savoir plus sur GBIF
                    <ExternalLink size={14} />
                </a>

            )}

            <Link
                to={`/species/${prediction.id}`}
                className="mt-4 block text-sm font-medium
                        text-forest-700 hover:underline"
            >
                Découvrir la fiche complète de cette espèce
            </Link>
        </article>
    );
}