import {
    ChevronLeft,
    ChevronRight
} from "lucide-react";

interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    page,
    totalPages,
    onPageChange
}: PaginationProps) {

    if (totalPages <= 1) return null;

    const start = Math.max(1, page - 2);

    const end = Math.min(totalPages, page + 2);

    const pages = Array.from(
        { length: end - start + 1 },
        (_, index) => start + index
    );

    return (
        <nav
            aria-label="Pagination du catalogue"
            className="flex flex-wrap items-center
                       justify-center gap-2"
        >

            <button
                type="button"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Page précédente"
                className="rounded-lg border
                           border-forest-100 bg-white
                           p-3 disabled:opacity-30"
            >
                <ChevronLeft size={18} />
            </button>

            {pages.map((number) => (

                <button
                    key={number}
                    type="button"
                    onClick={() => onPageChange(number)}
                    aria-current={
                        page === number ? "page" : undefined
                    }
                    className={`
                        min-w-11 rounded-lg px-4 py-3
                        text-sm font-medium

                        ${page === number
                            ? "bg-forest-700 text-white"
                            : "border border-forest-100 bg-white"
                        }
                    `}
                >
                    {number}
                </button>

            ))}

            <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Page suivante"
                className="rounded-lg border
                           border-forest-100 bg-white
                           p-3 disabled:opacity-30"
            >
                <ChevronRight size={18} />
            </button>

        </nav>
    );
}