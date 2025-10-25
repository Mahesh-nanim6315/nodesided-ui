import express from "express";
import { Result, getLabResults, markViewed } from "../controllers/labResult.js";

const router = express.Router();

router.post("/lab-results", Result);
router.get("/lab-results", getLabResults);
router.put("/lab-results/:id/viewed", markViewed);

export default router;
