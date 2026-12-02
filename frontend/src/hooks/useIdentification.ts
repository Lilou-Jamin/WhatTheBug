import { useState, useEffect, useRef } from "react";

import {
    identifyInsect
} from "../services/identification.service";

import type {
    IdentificationResponse
} from "../types/identification.types";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

export function useIdentification() {

    const [file, setFile] = useState<File | null>(null);

    const [preview, setPreview] = useState<string | null>(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const [result, setResult] =
        useState<IdentificationResponse | null>(null);

    const controllerRef =
        useRef<AbortController | null>(null);

    useEffect(() => {

        if (!file) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(file);

        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [file]);

    useEffect(() => {
        return () => {
            controllerRef.current?.abort();
        };
    }, []);

    function cancelAnalysis() {

        controllerRef.current?.abort();
        controllerRef.current = null;

        setLoading(false);
    }

    function selectFile(selectedFile: File) {

        if (!ALLOWED_TYPES.includes(selectedFile.type)) {
            setError(
                "Veuillez sélectionner une image JPG, PNG ou WEBP."
            );
            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setError(
                "Votre image ne doit pas dépasser 10 Mo."
            );
            return;
        }

        cancelAnalysis();

        setError(null);
        setResult(null);
        setFile(selectedFile);
    }

    async function analyze() {

        if (!file || controllerRef.current) {
            return;
        }

        const controller = new AbortController();

        controllerRef.current = controller;

        setLoading(true);
        setError(null);
        setResult(null);

        try {

            const response = await identifyInsect(
                file,
                controller.signal
            );

            if (!controller.signal.aborted) {
                setResult(response);
            }

        } catch (error) {

            if (controller.signal.aborted) {
                return;
            }

            setError(
                error instanceof Error
                    ? error.message
                    : "Impossible d'analyser cette image."
            );

        } finally {

            if (controllerRef.current === controller) {

                controllerRef.current = null;
                setLoading(false);
            }
        }
    }

    function reset() {

        cancelAnalysis();

        setFile(null);
        setPreview(null);
        setResult(null);
        setError(null);
    }

    return {
        file,
        preview,
        loading,
        error,
        result,
        selectFile,
        analyze,
        reset,
        cancelAnalysis
    };
}