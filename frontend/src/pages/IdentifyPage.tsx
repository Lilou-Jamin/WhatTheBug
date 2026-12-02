import {
    ScanLine,
    AlertCircle,
    Camera,
    Sun,
    Focus
} from "lucide-react";

import {
    useIdentification
} from "../hooks/useIdentification";

import ImageUpload from
    "../components/identification/ImageUpload";

import ImagePreview from
    "../components/identification/ImagePreview";

import AnalysisLoader from
    "../components/identification/AnalysisLoader";

import IdentificationResult from
    "../components/identification/IdentificationResult";

const tips = [
    {
        icon: Focus,
        title: "Une image nette",
        description:
            "Assurez-vous que l'insecte est bien visible."
    },
    {
        icon: Sun,
        title: "Un bon éclairage",
        description:
            "Privilégiez une lumière naturelle."
    },
    {
        icon: Camera,
        title: "Un plan rapproché",
        description:
            "Photographiez les détails de l'insecte."
    }
];

export default function IdentifyPage() {

    const {
        file,
        preview,
        loading,
        error,
        result,
        selectFile,
        analyze,
        reset,
        cancelAnalysis
    } = useIdentification();

    return (
        <section className="mx-auto max-w-4xl
                            px-6 py-16">

            {/* En-tête */}

            <div className="mb-10 text-center">

                <div className="mb-5 inline-flex
                                rounded-2xl bg-forest-100
                                p-4 text-forest-700">

                    <ScanLine size={32} />

                </div>

                <h1 className="text-4xl font-bold
                               tracking-tight md:text-5xl">
                    Quel est cet insecte ?
                </h1>

                <p className="mx-auto mt-4 max-w-xl
                              leading-relaxed text-gray-600">
                    Importez une photographie et laissez
                    notre intelligence artificielle vous
                    proposer une identification.
                </p>

            </div>

            {/* Importation et prévisualisation */}

            <div className="space-y-5 rounded-3xl
                            border border-forest-100
                            bg-white p-5 shadow-sm sm:p-8">

                {!file && (

                    <ImageUpload
                        onFileSelect={selectFile}
                        disabled={loading}
                    />

                )}

                {file && preview && (

                    <ImagePreview
                        file={file}
                        preview={preview}
                        onRemove={reset}
                        disabled={loading}
                    />

                )}

                {/* Gestion des erreurs */}

                {error && (

                    <div
                        role="alert"
                        className="flex items-start gap-3
                                   rounded-xl border
                                   border-red-200 bg-red-50
                                   p-4 text-red-700"
                    >

                        <AlertCircle
                            size={20}
                            className="shrink-0"
                        />

                        <p className="text-sm">
                            {error}
                        </p>

                    </div>

                )}

                {/* Bouton d'identification */}

                {!loading && !result && (

                    <button
                        type="button"
                        onClick={analyze}
                        disabled={!file}
                        className="flex w-full items-center
                                   justify-center gap-3
                                   rounded-xl bg-forest-700
                                   px-6 py-4 font-medium
                                   text-white transition
                                   hover:bg-forest-900
                                   disabled:opacity-40"
                    >
                        <ScanLine size={22} />
                        Identifier mon insecte
                    </button>

                )}

                {/* Animation de chargement */}

                {loading && (

                    <AnalysisLoader
                        onCancel={cancelAnalysis}
                    />

                )}

                {/* Résultats de l'identification */}

                {result && !loading && (

                    <IdentificationResult
                        result={result}
                        onReset={reset}
                    />

                )}

            </div>

            {/* Conseils de photographie */}

            {!result && !loading && (

                <div className="mt-12">

                    <h2 className="mb-6 text-center
                                   text-2xl font-bold">
                        Pour une meilleure identification
                    </h2>

                    <div className="grid gap-4
                                    sm:grid-cols-3">

                        {tips.map((tip) => {

                            const Icon = tip.icon;

                            return (

                                <article
                                    key={tip.title}
                                    className="rounded-2xl
                                               border
                                               border-forest-100
                                               bg-white p-5"
                                >

                                    <Icon
                                        size={24}
                                        className="mb-3
                                                   text-forest-500"
                                    />

                                    <h3 className="font-semibold">
                                        {tip.title}
                                    </h3>

                                    <p className="mt-2 text-sm
                                                  text-gray-500">
                                        {tip.description}
                                    </p>

                                </article>

                            );
                        })}

                    </div>

                </div>

            )}

        </section>
    );
}