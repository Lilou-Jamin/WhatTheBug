import type {
    Request,
    Response,
    NextFunction
} from "express";

import multer from "multer";

import {
    AIServiceError
} from "../services/ai.service.js";

export function errorHandler(
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {

    if (error instanceof multer.MulterError) {

        if (error.code === "LIMIT_FILE_SIZE") {
            res.status(413).json({
                success: false,
                message: "Image trop volumineuse (10 Mo maximum)"
            });

            return;
        }

        res.status(400).json({
            success: false,
            message: "Erreur lors de l'importation du fichier"
        });

        return;
    }

    if (
        error instanceof Error &&
        error.message === "UNSUPPORTED_IMAGE_FORMAT"
    ) {
        res.status(415).json({
            success: false,
            message: "Format d'image non supporté"
        });

        return;
    }

    if (error instanceof AIServiceError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message
        });

        return;
    }

    console.error(error);

    res.status(500).json({
        success: false,
        message: "Une erreur interne est survenue"
    });
}