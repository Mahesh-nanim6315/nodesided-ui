import { Router } from "express";
const router = Router();
import { createAppointment, getAppointments } from "../../node-ui/controllers/appointmentController.js";


router.post("/appointments", createAppointment);
router.get("/appointments", getAppointments);

export default router;
