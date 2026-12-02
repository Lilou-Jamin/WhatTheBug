import { Router } from "express";

import {
    getSpecies,
    getFilters,
    getSpeciesById
} from "../controllers/species.controller.js";

const router = Router();

router.get("/species", getSpecies);

router.get("/species/filters", getFilters);

router.get("/species/:id", getSpeciesById);

export default router;