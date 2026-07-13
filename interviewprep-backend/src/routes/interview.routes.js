console.log("Interview route loaded");

import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { endInterview, getInterviewDetails, nextQuestion, practiceAgain, saveDraftAnswer, startMockInterview } from "../controllers/mockInterview.controller.js";

const router = express.Router();

router.route("/start-mock-interview").post(verifyJWT, startMockInterview);
router.route("/:interviewId").get(verifyJWT, getInterviewDetails);
router.route("/:interviewId/save-draft").post(verifyJWT, saveDraftAnswer);
router.route("/:interviewId/next-question").post(verifyJWT, nextQuestion);
router.route("/:interviewId/end").patch(verifyJWT, endInterview);
router.route("/practice-again/:interviewId").post(verifyJWT, practiceAgain);

export default router;