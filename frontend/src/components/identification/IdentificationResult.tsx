import {
    CheckCircle2,
    AlertTriangle,
    CircleHelp,
    XCircle,
    Clock,
    Database,
    Cpu,
    RotateCcw
} from "lucide-react";

import SpeciesCard from "./SpeciesCard";

import type {
    IdentificationResponse
} from "../../types/identification.types";

interface IdentificationResultProps {
    result: IdentificationResponse;
    onReset: () => void;
}

const statusConfig = {
    identified: {
        title: "Identification probable",
        icon: CheckCircle2,
        style: "border-green-200 bg-green-50 text-green-800"
    },

    uncertain: {
        title: "Identification incertaine",
        icon: AlertTriangle,
        style: "border-amber-200 bg-amber-50 text-amber-800"
    },

    unknown: {
        title: "Espèce non reconnue",
        icon: CircleHelp,
        style: "border-indigo-200 bg-indigo-50 text-indigo-800"
    },

    not_insect: {
        title: "Aucun insecte reconnu",
        icon: XCircle,
        style: "border-red-200 bg-red-50 text-red-800"
    }
};

export default function IdentificationResult({
    result,
    onReset
}: IdentificationResultProps) {

    const config = statusConfig[result.status];

    const StatusIcon = config.icon;

    return (
        <section className="space-y-6" aria-live="polite">

            <div className={`
                flex items-start gap-4 rounded-2xl
                border p-5 ${config.style}
            `}>

                <StatusIcon
                    size={28}
                    className="shrink-0"
                />

                <div>

                    <h2 className="text-lg font-bold">
                        {config.title}
                    </h2>

                    <p className="mt-1 text-sm">
                        {result.message}
                    </p>

                </div>

            </div>

            {result.predictions.length > 0 && (

                <div className="space-y-4">

                    <h2 className="text-2xl font-bold">

                        {result.status === "identified"
                            ? "Espèces proposées"
                            : "Correspondances possibles"
                        }

                    </h2>

                    {result.status === "unknown" && (

                        <p className="text-sm text-gray-600">
                            Ces espèces sont les plus proches
                            dans notre catalogue, mais aucune
                            ne constitue une identification fiable.
                        </p>

                    )}

                    {result.predictions.map(
                        (prediction, index) => (

                            <SpeciesCard
                                key={prediction.id}
                                prediction={prediction}
                                rank={index + 1}
                                highlighted={
                                    index === 0 &&
                                    result.status === "identified"
                                }
                            />

                        )
                    )}

                    <p className="text-xs leading-relaxed
                                  text-gray-500">
                        Les scores sont relatifs aux espèces
                        présentes dans notre catalogue.
                        Ils ne représentent pas une probabilité
                        garantie d'identification correcte.
                    </p>

                </div>

            )}

            <div className="grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl border
                                border-forest-100 bg-white p-4">

                    <Clock
                        size={20}
                        className="mb-2 text-forest-500"
                    />

                    <p className="text-xs text-gray-500">
                        Temps de traitement
                    </p>

                    <p className="mt-1 font-bold">
                        {result.processingTimeMs} ms
                    </p>

                </div>

                <div className="rounded-xl border
                                border-forest-100 bg-white p-4">

                    <Database
                        size={20}
                        className="mb-2 text-forest-500"
                    />

                    <p className="text-xs text-gray-500">
                        Espèces du catalogue
                    </p>

                    <p className="mt-1 font-bold">
                        {result.candidateCount}
                    </p>

                </div>

                <div className="rounded-xl border
                                border-forest-100 bg-white p-4">

                    <Cpu
                        size={20}
                        className="mb-2 text-forest-500"
                    />

                    <p className="text-xs text-gray-500">
                        Modèle utilisé
                    </p>

                    <p className="mt-1 font-bold">
                        {result.model}
                    </p>

                </div>

            </div>

            <button
                type="button"
                onClick={onReset}
                className="flex w-full items-center
                           justify-center gap-2 rounded-xl
                           bg-forest-700 px-6 py-4
                           font-medium text-white
                           transition hover:bg-forest-900"
            >
                <RotateCcw size={20} />
                Identifier un autre insecte
            </button>

        </section>
    );
}