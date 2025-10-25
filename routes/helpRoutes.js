import { Router } from "express";
import { createHelpTicket, getHelpTickets } from "../controllers/helpController.js";

const router = Router();

router.post("/help", createHelpTicket);
router.get("/help", getHelpTickets);

export default router;
