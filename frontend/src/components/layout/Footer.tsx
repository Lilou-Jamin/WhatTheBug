import { Bug } from "lucide-react";

export default function Footer() {

    return (
        <footer className="border-t border-forest-100 bg-white">

            <div className="mx-auto flex max-w-7xl flex-col
                            items-center justify-between gap-4
                            px-6 py-8 md:flex-row">

                <div className="flex items-center gap-2">
                    <Bug size={22} />
                    <span className="font-bold">
                        WhatTheBug
                    </span>
                </div>

                <p className="text-center text-sm text-gray-500">
                    Projet universitaire — Intelligence artificielle
                    et biodiversité.
                </p>

                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} WhatTheBug
                </p>

            </div>

        </footer>
    );
}