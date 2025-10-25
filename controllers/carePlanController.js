import db from "../db.js";

export async function createCarePlan(req, res) {
  try {
    const {
      patient_name,
      doctor_name,
      diagnosis,
      start_date,
      end_date,
      status
    } = req.body;

    const [id] = await db("careplans").insert({
      patient_name,
      doctor_name,
      diagnosis,
      start_date,
      end_date,
      status
    });

    res.status(201).json({ id });
  } catch (err) {
    console.error("Error creating care plan:", err);
    res.status(500).json({ error: "Failed to create care plan" });
  }
}

export async function getCarePlans(req, res) {
  try {
    const carePlans = await db("careplans").select("*");
    res.json(carePlans);
  } catch (err) {
    console.error("Error fetching care plans:", err);
    res.status(500).json({ error: "Failed to fetch care plans" });
  }
}


