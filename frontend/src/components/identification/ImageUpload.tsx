import { useRef, useState } from "react";

import type {
    DragEvent,
    ChangeEvent
} from "react";

import {
    ImagePlus,
    UploadCloud
} from "lucide-react";

interface ImageUploadProps {
    onFileSelect: (file: File) => void;
    disabled?: boolean;
}

export default function ImageUpload({
    onFileSelect,
    disabled = false
}: ImageUploadProps) {

    const inputRef = useRef<HTMLInputElement>(null);

    const [dragging, setDragging] = useState(false);

    function handleDragOver(
        event: DragEvent<HTMLDivElement>
    ) {

        event.preventDefault();

        if (!disabled) {
            setDragging(true);
        }
    }

    function handleDragLeave(
        event: DragEvent<HTMLDivElement>
    ) {

        event.preventDefault();

        setDragging(false);
    }

    function handleDrop(
        event: DragEvent<HTMLDivElement>
    ) {

        event.preventDefault();

        setDragging(false);

        if (disabled) return;

        const file = event.dataTransfer.files[0];

        if (file) {
            onFileSelect(file);
        }
    }

    function handleChange(
        event: ChangeEvent<HTMLInputElement>
    ) {

        const file = event.target.files?.[0];

        if (file && !disabled) {
            onFileSelect(file);
        }

        event.target.value = "";
    }

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
                rounded-2xl border-2 border-dashed
                p-10 text-center transition-all

                ${dragging
                    ? "border-forest-700 bg-forest-100"
                    : "border-forest-300 bg-cream"
                }

                ${disabled ? "opacity-50" : ""}
            `}
        >

            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleChange}
                disabled={disabled}
                className="hidden"
                aria-label="Sélectionner une photographie"
            />

            <div className="mx-auto mb-5 flex h-16 w-16
                            items-center justify-center
                            rounded-2xl bg-forest-100
                            text-forest-700">

                {dragging
                    ? <UploadCloud size={32} />
                    : <ImagePlus size={32} />
                }

            </div>

            <h2 className="text-xl font-semibold">

                {dragging
                    ? "Déposez votre image"
                    : "Importez votre photographie"
                }

            </h2>

            <p className="mt-2 text-sm text-gray-500">
                Glissez-déposez une image ici
                ou parcourez vos fichiers.
            </p>

            <button
                type="button"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                className="mt-6 rounded-xl bg-forest-700
                           px-6 py-3 font-medium text-white
                           transition hover:bg-forest-900
                           disabled:opacity-50"
            >
                Parcourir mes fichiers
            </button>

            <p className="mt-5 text-xs text-gray-500">
                JPG, PNG, WEBP — 10 Mo maximum
            </p>

        </div>
    );
}