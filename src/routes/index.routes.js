import express from "express";

// Importar todas as rotas
import countryRouter from "./countryRoutes.js";
import curiosityRouter from "./curiosityRoutes.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Rotas públicas
router.use("/country", countryRouter);
router.use("/curiosidades", curiosityRouter);

// Rotas protegidas
router.use(authMiddleware);

export default router;
