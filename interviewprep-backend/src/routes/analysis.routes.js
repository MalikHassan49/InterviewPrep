import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { analyzeResume } from "../controllers/analysis.controller.js";

const router = express.Router();

router.route("/analyze-resume").post(verifyJWT, analyzeResume);

export default router;