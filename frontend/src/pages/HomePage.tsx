import { Link } from "react-router-dom";

import {
    ArrowRight,
    Camera,
    ScanLine,
    Leaf,
    Sparkles
} from "lucide-react";

const steps = [
    {
        icon: Camera,
        title: "Photographiez",
        description:
            "Prenez une photographie de l'insecte que vous souhaitez identifier."
    },
    {
        icon: ScanLine,
        title: "Analysez",
        description:
            "Notre intelligence artificielle analyse votre photographie."
    },
    {
        icon: Leaf,
        title: "Découvrez",
        description:
            "Découvrez les espèces proposées et leur classification."
    }
];

export default function HomePage() {

    return (
        <>
            <section className="mx-auto grid max-w-7xl
                                items-center gap-12 px-6 py-20
                                lg:grid-cols-2">

                <div>

                    <div className="mb-6 inline-flex items-center
                                    gap-2 rounded-full bg-forest-100
                                    px-4 py-2 text-sm text-forest-700">

                        <Sparkles size={16} />

                        Explorez la biodiversité

                    </div>

                    <h1 className="text-5xl font-bold leading-tight
                                   tracking-tight text-forest-900
                                   md:text-6xl">

                        La nature n'a jamais été aussi

                        <span className="text-forest-500">
                            {" "}fascinante.
                        </span>

                    </h1>

                    <p className="mt-6 max-w-lg text-lg
                                  leading-relaxed text-gray-600">

                        Identifiez les insectes qui vous entourent
                        grâce à l'intelligence artificielle et
                        découvrez la richesse de la biodiversité.

                    </p>

                    <Link
                        to="/identify"
                        className="mt-8 inline-flex items-center
                                   gap-3 rounded-xl bg-forest-700
                                   px-6 py-4 font-medium text-white
                                   transition hover:bg-forest-900"
                    >
                        Identifier un insecte
                        <ArrowRight size={20} />
                    </Link>

                    <p className="mt-4 text-sm text-gray-500">
                        Gratuit · Sans inscription · Propulsé par BioCLIP 2
                    </p>

                </div>

                <div className="overflow-hidden rounded-3xl shadow-xl">

                    <img
                        src="/images/hero-insect.jpg"
                        alt="Insecte photographié dans son habitat naturel"
                        className="h-100 w-full object-cover lg:h-130"
                    />

                </div>

            </section>

            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <div className="mb-12 text-center">

                        <h2 className="text-3xl font-bold">
                            Comment ça fonctionne ?
                        </h2>

                        <p className="mt-3 text-gray-500">
                            Identifiez un insecte en trois étapes simples.
                        </p>

                    </div>

                    <div className="grid gap-6 md:grid-cols-3">

                        {steps.map((step) => {

                            const Icon = step.icon;

                            return (
                                <article
                                    key={step.title}
                                    className="rounded-2xl border
                                               border-forest-100
                                               bg-cream p-8"
                                >

                                    <div className="mb-5 inline-flex
                                                    rounded-xl bg-forest-100
                                                    p-4 text-forest-700">
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="text-xl font-bold">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 leading-relaxed
                                                  text-gray-600">
                                        {step.description}
                                    </p>

                                </article>
                            );
                        })}

                    </div>

                </div>

            </section>
        </>
    );
}