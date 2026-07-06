import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { getFeedback } from "../controllers/feedback.controller.js";

const router = express.Router();

router.route("/:interviewId").get(verifyJWT, getFeedback);

export default router;