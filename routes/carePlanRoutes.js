import { Router } from "express";
import { createCarePlan, getCarePlans } from "../controllers/carePlanController.js";

const router = Router();

router.post("/careplans", createCarePlan);
router.get("/careplans", getCarePlans);

export default router;
