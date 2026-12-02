import type {
    IdentificationResponse,
    ApiError
} from "../types/identification.types";

const API_URL =
    import.meta.env.VITE_API_URL
    || "http://localhost:3000/api";

export async function identifyInsect(
    file: File,
    signal?: AbortSignal
): Promise<IdentificationResponse> {

    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch(
        `${API_URL}/identify`,
        {
            method: "POST",
            body: formData,
            signal
        }
    );

    if (!response.ok) {

        const error: ApiError | null =
            await response.json().catch(() => null);

        throw new Error(
            error?.message
            || "Une erreur est survenue pendant l'analyse."
        );
    }

    return await response.json() as IdentificationResponse;
}