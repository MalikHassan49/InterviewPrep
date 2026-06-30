console.log("Interview route loaded");

import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { getInterviewDetails, saveDraftAnswer, startMockInterview } from "../controllers/mockInterview.controller.js";

const router = express.Router();

router.route("/start-mock-interview").post(verifyJWT, startMockInterview);
router.route("/:interviewId").get(verifyJWT, getInterviewDetails);
router.route("/:interviewId/save-draft").post(verifyJWT, saveDraftAnswer);

export default router;