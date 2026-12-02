import { useState } from "react";

import {
    Bug,
    Menu,
    X
} from "lucide-react";

import {
    Link,
    NavLink
} from "react-router-dom";

const navigation = [
    { label: "Accueil", path: "/" },
    { label: "Identifier", path: "/identify" },
    { label: "Explorer", path: "/explore" },
    { label: "À propos", path: "/about" }
];

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b
                           border-forest-100 bg-white">

            <nav className="mx-auto flex h-18 max-w-7xl
                            items-center justify-between px-6">

                <Link
                    to="/"
                    className="flex items-center gap-2"
                    onClick={() => setMenuOpen(false)}
                >
                    <div className="rounded-xl bg-forest-700
                                    p-2 text-white">
                        <Bug size={24} />
                    </div>

                    <span className="text-xl font-bold
                                     tracking-tight">
                        WhatTheBug
                    </span>
                </Link>

                <div className="hidden items-center gap-8 md:flex">

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors
                                ${isActive
                                    ? "text-forest-700"
                                    : "text-gray-500 hover:text-forest-700"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                </div>

                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Afficher ou masquer le menu"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen
                        ? <X size={26} />
                        : <Menu size={26} />
                    }
                </button>

            </nav>

            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-forest-100
                               bg-white p-4 md:hidden"
                >
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `block rounded-lg px-4 py-3
                                ${isActive
                                    ? "bg-forest-100 text-forest-700"
                                    : "text-gray-600"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            )}

        </header>
    );
}