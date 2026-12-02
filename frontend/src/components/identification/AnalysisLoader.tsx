import {
    LoaderCircle,
    ScanLine
} from "lucide-react";

interface AnalysisLoaderProps {
    onCancel: () => void;
}

export default function AnalysisLoader({
    onCancel
}: AnalysisLoaderProps) {

    return (
        <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-forest-100
                       bg-cream p-8 text-center"
        >

            <div className="relative mx-auto mb-6
                            flex h-20 w-20 items-center
                            justify-center">

                <LoaderCircle
                    size={80}
                    className="absolute animate-spin
                               text-forest-300"
                />

                <ScanLine
                    size={32}
                    className="text-forest-700"
                />

            </div>

            <h2 className="text-xl font-semibold">
                Analyse en cours...
            </h2>

            <p className="mt-3 text-sm text-gray-600">
                BioCLIP 2 compare votre photographie
                aux espèces de notre catalogue.
            </p>

            <p className="mt-2 text-xs text-gray-500">
                Cette opération peut prendre quelques secondes.
            </p>

            <button
                type="button"
                onClick={onCancel}
                className="mt-6 text-sm font-medium
                           text-gray-500 hover:text-red-600"
            >
                Annuler l'analyse
            </button>

        </div>
    );
}