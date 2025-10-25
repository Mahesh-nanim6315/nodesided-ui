import knex from "../db.js";

export const Result = async (req, res) => {
  const {
    patient_id,
    doctor_id,
    patient_name,
    test_name,
    result,
    status,
    date
  } = req.body;

  if (!patient_id || !doctor_id || !patient_name || !test_name || !result || !status || !date) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    await knex("lab_results").insert({
      patient_id,
      doctor_id,
      patient_name,
      test_name,
      result,
      status,
      date
    });

    res.status(201).json({ message: "Lab result added successfully" });
  } catch (err) {
    console.error("Error saving lab result:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getLabResults = async (req, res) => {
  try {
    const results = await knex("lab_results").select("*");
    res.status(200).json(results);
  } catch (err) {
    console.error("Error fetching lab results:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const markViewed = async (req, res) => {
  const { id } = req.params;

  try {
    await knex("lab_results")
      .where({ id })
      .update({ status: "Completed" }); // or "Viewed" if you have that status

    res.status(200).json({ message: "Lab result marked as viewed" });
  } catch (err) {
    console.error("Error updating lab result:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};



