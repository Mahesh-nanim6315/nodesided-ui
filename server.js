import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import db from './db.js';
import cookieParser from 'cookie-parser';


dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser()); // cookie parsing for all routes

// CORS minimal for dev: allow client (adjust as needed)
import cors from 'cors';
import labRoutes from '../nodesided-ui/routes/labRoutes.js';
import medicalRecordRoutes from '../nodesided-ui/routes/medicalRecord.js';
import prescriptionRoutes from '../nodesided-ui/routes/prescription.js';
import patientRoutes from '../nodesided-ui/routes/patient.js';
import doctorRoutes from '../nodesided-ui/routes/doctor.js';
import appointmentRoutes from '../nodesided-ui/routes/appointmentRoutes.js';
import carePlanRoutes from "../nodesided-ui/routes/carePlanRoutes.js";
import formRoutes from "../nodesided-ui/routes/formRoutes.js";
import helpRoutes from "../nodesided-ui/routes/helpRoutes.js";

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

// Auto Logout (Session expiry)
setInterval(async () => {
  await db("sessions").where("expires_at", "<", new Date()).del();
  console.log("🧹 Expired sessions cleaned");
}, 1000 * 60 * 60); // every 1hr


app.use('/api/auth', authRoutes);
app.use('/api', labRoutes);
app.use('/api', medicalRecordRoutes);
app.use('/api', prescriptionRoutes);
app.use("/api", patientRoutes);
app.use("/api", doctorRoutes);
app.use("/api", appointmentRoutes);
app.use("/api", carePlanRoutes);
app.use("/api", formRoutes);
app.use("/api", helpRoutes);



// health
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
