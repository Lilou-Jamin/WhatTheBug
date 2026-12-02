import { Link } from "react-router-dom";

import { ArrowRight } from "lucide-react";

import SpeciesImage from "./SpeciesImage";

import type {
    Species
} from "../../types/identification.types";

interface CatalogCardProps {
    species: Species;
}

export default function CatalogCard({
    species
}: CatalogCardProps) {

    return (
        <article className="flex h-full flex-col
                            overflow-hidden rounded-2xl
                            border border-forest-100
                            bg-white transition
                            hover:shadow-lg">

            <SpeciesImage species={species} />

            <div className="flex flex-1 flex-col p-5">

                {species.order && (

                    <span className="mb-3 w-fit rounded-full
                                     bg-forest-100 px-3 py-1
                                     text-xs font-medium
                                     text-forest-700">
                        {species.order}
                    </span>

                )}

                <h2 className="text-lg font-bold">
                    {species.commonName}
                </h2>

                <p className="mt-1 text-sm italic
                              text-gray-500">
                    {species.scientificName}
                </p>

                {species.family && (

                    <p className="mt-3 text-xs text-gray-500">
                        Famille : {species.family}
                    </p>

                )}

                <div className="mt-auto pt-5">

                    <Link
                        to={`/species/${species.id}`}
                        className="inline-flex items-center
                                   gap-2 text-sm font-medium
                                   text-forest-700 hover:underline"
                    >
                        Découvrir l'espèce
                        <ArrowRight size={16} />
                    </Link>

                </div>

            </div>

        </article>
    );
}