import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { analyzeResume, exportAnalysisPDF, generateQuestions, getAnalysis, reAnalyzeResume, regenerateQuestions } from "../controllers/analysis.controller.js";

const router = express.Router();

router.route("/analyze-resume").post(verifyJWT, analyzeResume);
router.route("/get-analysis").get(verifyJWT, getAnalysis);
router.route("/reanalyze-resume").patch(verifyJWT, reAnalyzeResume);
router.route("/export-pdf").get(verifyJWT, exportAnalysisPDF);
router.route("/questions").get(verifyJWT, generateQuestions);
router.route("/regenerate-questions").post(verifyJWT, regenerateQuestions);
export default router;