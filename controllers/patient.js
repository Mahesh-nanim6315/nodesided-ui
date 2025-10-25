import knex from "../db.js";

export const getAllPatients = async (req, res) => {
  const patients = await knex("patients").select("*");
  res.json(patients);
  console.log("All patients",patients);
};

export const createPatient = async (req, res) => {
  try {
    console.log("Incoming patient data:", req.body); 
    await knex("patients").insert(req.body).debug();
    res.status(201).json({ message: "Patient created" });
  } catch (err) {
    console.error("Insert error:", err); 
    res.status(500).json({ message: "Error creating patient" });
  }
};

export const updatePatient = async (req, res) => {
  try {
    console.log("Update payload:", req.body);

    // ✅ Remove created_at to avoid MySQL datetime format error
    const { created_at, ...safePayload } = req.body;

    // ✅ Optionally update updated_at manually
    safePayload.updated_at = new Date(); // or use dayjs().format("YYYY-MM-DD HH:mm:ss")

    const result = await knex("patients")
      .where("id", req.params.id)
      .update(safePayload)
      .debug();

    console.log("Rows updated:", result);
    res.json({ message: "Patient updated" });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Error updating patient" });
  }
};



export const deletePatient = async (req, res) => {
  try {
    await knex("patients").where("id", req.params.id).del();
    res.json({ message: "Patient deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting patient" });
  }
};
