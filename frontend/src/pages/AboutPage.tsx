export default function AboutPage() {

    return (
        <section className="mx-auto max-w-4xl px-6 py-16">

            <h1 className="text-4xl font-bold">
                À propos de WhatTheBug
            </h1>

            <p className="mt-6 leading-relaxed text-gray-600">
                WhatTheBug est un projet universitaire visant à
                rendre la découverte de la biodiversité accessible
                grâce à l'intelligence artificielle.
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
                L'application utilise BioCLIP 2 pour proposer des
                identifications d'insectes à partir de photographies
                et GBIF pour enrichir son catalogue taxonomique.
            </p>

        </section>
    );
}