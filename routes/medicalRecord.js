import express from "express";

import { getAllMedicalRecords } from "../controllers/medicalRecord.js";
import { getMedicalRecordById } from "../controllers/medicalRecord.js";
import { createMedicalRecord } from "../controllers/medicalRecord.js";
import { updateMedicalRecordStatus } from "../controllers/medicalRecord.js";

const router = express.Router();

router.get("/medical-records", getAllMedicalRecords);
router.get("/medical-records/:id", getMedicalRecordById);
router.post("/medical-records", createMedicalRecord);
router.put("/medical-records/:id/status", updateMedicalRecordStatus);


export default router;
