import knex from "../db.js";

export const createPrescription = async (req, res) => {
  const {
    record_id,
    patient_id,
    doctor_id,
    patient_name,
    doctor_name,
    date,
    diagnosis,
    medications,
    instructions,
    status,
  } = req.body;

   console.log("Incoming prescription:", req.body);


  if (!record_id || !patient_id || !doctor_id || !patient_name || !doctor_name || !date || !diagnosis || !medications) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    await knex("prescriptions").insert({
      record_id,
      patient_id,
      doctor_id,
      patient_name,
      doctor_name,
      date: req.body.date.split("T")[0],
      diagnosis,
      medications: JSON.stringify(medications),
      instructions,
      status: status || "Active",
    });
    res.status(201).json({ message: "Prescription created successfully" });
    alert("prescription created successfully")
  } catch (err) {
    console.error("Error creating prescription:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getPrescriptions = async (req, res) => {
  try {
    const results = await knex("prescriptions").select("*");
    res.status(200).json(results);
  } catch (err) {
    console.error("Error fetching prescriptions:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getPrescriptionById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await knex("prescriptions").where({ id }).first();
    if (!result) return res.status(404).json({ message: "Not found" });
    res.status(200).json(result);
  } catch (err) {
    console.error("Error fetching prescription:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updatePrescriptionStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    await knex("prescriptions").where({ id }).update({ status });
    res.status(200).json({ message: "Status updated" });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
