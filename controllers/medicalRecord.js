import knex from "../db.js";


export const getAllMedicalRecords = async (req, res) => {
  console.log("✅ GET /medical-records hit");
  try {
    const records = await knex("medical_records").select("*");
    res.status(200).json(records);
  } catch (err) {
    console.error("❌ Error fetching records:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const getMedicalRecordById = async (req, res) => {
  const { id } = req.params;
  try {
    const record = await knex("medical_records").where({ id }).first();
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.status(200).json(record);
  } catch (err) {
    console.error("Error fetching record:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createMedicalRecord = async (req, res) => {
  const {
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

  console.log("Incoming data:", req.body);


  if (!patient_id || !doctor_id || !patient_name || !doctor_name || !date || !diagnosis || !medications) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    await knex("medical_records").insert({
      patient_id,
      doctor_id,
      patient_name,
      doctor_name,
      date,
      diagnosis,
      medications,
      instructions,
      status: status || "Active",
    });
    res.status(201).json({ message: "Medical record created successfully" });
  } catch (err) {
    console.error("❌ Error inserting record:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateMedicalRecordStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await knex("medical_records").where({ id }).update({ status });
    res.status(200).json({ message: "Status updated successfully" });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
