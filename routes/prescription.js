import express from "express";

import { createPrescription, getPrescriptionById, getPrescriptions, updatePrescriptionStatus } from "../../nodesided-ui/controllers/prescription.js";

const router = express.Router();

router.post("/prescriptions", createPrescription);
router.get("/prescriptions", getPrescriptions);
router.get("/prescriptions/:id", getPrescriptionById);
router.put("/prescriptions/:id/status", updatePrescriptionStatus);

export default router;
