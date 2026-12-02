import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import identifyRoutes from "./routes/identify.routes.js";
import speciesRoutes from "./routes/species.routes.js";

import {
    errorHandler
} from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(cors({
    origin: process.env.FRONTEND_URL
        || "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (_req, res) => {
    res.json({
        status: "ok",
        service: "WhatTheBug Backend"
    });
});

app.use("/api", identifyRoutes);
app.use("/api", speciesRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`WhatTheBug API : http://localhost:${PORT}`);
});