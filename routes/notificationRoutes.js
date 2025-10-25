import express from "express";
import { createNotify, sentNotify } from "../controllers/notificationController.js";
import authMiddleware from "../middleware/authMiddleware.js";   

const router = express.Router();


router.get("/notifications", authMiddleware, createNotify);
router.post("/notifications", sentNotify);