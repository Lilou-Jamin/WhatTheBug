import type {
    Request,
    Response,
    NextFunction
} from "express";

import { aiService } from "../services/ai.service.js";

export async function identifyInsect(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {
        if (!req.file) {
            res.status(400).json({
                success: false,
                message: "Aucune image fournie"
            });

            return;
        }

        const startTime = performance.now();

        const result = await aiService.predict(req.file);

        const processingTimeMs = Math.round(
            performance.now() - startTime
        );

        res.status(200).json({
            success: true,
            processingTimeMs,
            ...result
        });

    } catch (error) {
        next(error);
    }
}

export async function getAIHealth(
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {
        const health = await aiService.health();

        res.status(200).json({
            success: true,
            ...health
        });

    } catch (error) {
        next(error);
    }
}