import express from "express";
import {
  getAllPatients,
  createPatient,
  updatePatient,
  deletePatient,
} from "../controllers/patient.js";

const router = express.Router();

router.get("/patients", getAllPatients);
router.post("/patients", createPatient);
router.put("/patients/:id", updatePatient);
router.delete("/patients/:id", deletePatient);

export default router;
