import type {
    Request,
    Response,
    NextFunction
} from "express";

import {
    speciesService
} from "../services/species.service.js";

export async function getSpecies(
    req: Request,
    res: Response,
    next: NextFunction
) {

    try {

        const params = new URLSearchParams();

        const allowedParams = [
            "search",
            "order",
            "family",
            "sort",
            "page",
            "limit"
        ];

        for (const key of allowedParams) {

            const value = req.query[key];

            if (typeof value === "string") {
                params.set(key, value);
            }
        }

        const result = await speciesService.getSpecies(
            params
        );

        res.json(result);

    } catch (error) {

        next(error);
    }
}

export async function getFilters(
    _req: Request,
    res: Response,
    next: NextFunction
) {

    try {

        const result = await speciesService.getFilters();

        res.json(result);

    } catch (error) {

        next(error);
    }
}

export async function getSpeciesById(
    req: Request,
    res: Response,
    next: NextFunction
) {

    try {

        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {

            res.status(400).json({
                success: false,
                message: "Identifiant d'espèce invalide."
            });

            return;
        }

        const result =
            await speciesService.getSpeciesById(id);

        res.json(result);

    } catch (error) {

        next(error);
    }
}