import { Router } from "express";
import { createForm, getForms } from "../controllers/formController.js";

const router = Router();

router.post("/forms", createForm);
router.get("/forms", getForms);

export default router;
