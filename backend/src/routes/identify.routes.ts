import { Router } from "express";

import {
    identifyInsect,
    getAIHealth
} from "../controllers/identify.controller.js";

import {
    upload
} from "../middlewares/upload.middleware.js";

const router = Router();

router.post(
    "/identify",
    upload.single("file"),
    identifyInsect
);

router.get(
    "/ai/health",
    getAIHealth
);

export default router;