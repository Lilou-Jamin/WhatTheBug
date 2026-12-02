import {
    X,
    Image as ImageIcon
} from "lucide-react";

interface ImagePreviewProps {
    file: File;
    preview: string;
    onRemove: () => void;
    disabled?: boolean;
}

export default function ImagePreview({
    file,
    preview,
    onRemove,
    disabled = false
}: ImagePreviewProps) {

    return (
        <div className="overflow-hidden rounded-2xl
                        border border-forest-100">

            <div className="relative bg-cream">

                <img
                    src={preview}
                    alt="Photographie à identifier"
                    className="max-h-96 w-full object-contain"
                />

                <button
                    type="button"
                    onClick={onRemove}
                    disabled={disabled}
                    aria-label="Supprimer la photographie"
                    className="absolute right-4 top-4
                               rounded-full bg-white p-2
                               shadow-md transition
                               hover:bg-red-50
                               hover:text-red-600
                               disabled:opacity-50"
                >
                    <X size={20} />
                </button>

            </div>

            <div className="flex items-center gap-3
                            bg-white p-4">

                <ImageIcon
                    size={22}
                    className="shrink-0 text-forest-500"
                />

                <div className="min-w-0">

                    <p className="truncate text-sm font-medium">
                        {file.name}
                    </p>

                    <p className="text-xs text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} Mo
                    </p>

                </div>

            </div>

        </div>
    );
}