import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { getActivities } from "../controllers/activity.controller.js";

const router = express.Router();

router.route("/activities").get(verifyJWT, getActivities);

export default router;