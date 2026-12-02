import { useState } from "react";

import { Bug } from "lucide-react";

import type {
    Species
} from "../../types/identification.types";

interface SpeciesImageProps {
    species: Species;
    className?: string;
}

export default function SpeciesImage({
    species,
    className = "h-48"
}: SpeciesImageProps) {

    const [failedUrl, setFailedUrl] =
        useState<string | null>(null);

    const image = species.image;

    const available =
        image && failedUrl !== image.url;

    return (
        <figure>

            <div className={`
                relative overflow-hidden
                bg-forest-100 ${className}
            `}>

                {available ? (

                    <img
                        src={image.url}
                        alt={species.commonName}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedUrl(image.url)}
                        className="h-full w-full object-cover"
                    />

                ) : (

                    <div className="flex h-full flex-col
                                    items-center justify-center
                                    gap-3 text-forest-500">

                        <Bug size={48} />

                        <span className="text-xs">
                            Image indisponible
                        </span>

                    </div>

                )}

            </div>

            {available && (

                <figcaption className="px-3 py-2
                                       text-xs text-gray-500">

                    {image.creator
                        || image.rightsHolder
                        || "Auteur non renseigné"}

                    {" · "}

                    <a
                        href={image.license}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                    >
                        Licence
                    </a>

                    {" · "}

                    <a
                        href={image.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                    >
                        Source GBIF
                    </a>

                </figcaption>

            )}

        </figure>
    );
}