import db from "../db.js";


export async function createAppointment(req, res) {
  try {
    const {
      full_name,
      gender,
      phone,
      age,
      referred_by_doctor,
      assigned_doctor,
      appointment_date,
      status,
    } = req.body;

    const [id] = await db("appointments").insert({
      full_name,
      gender,
      phone,
      age,
      referred_by_doctor,
      assigned_doctor,
      appointment_date,
      status,
    });

    res.status(201).json({ id });
  } catch (err) {
    console.error("Error creating appointment:", err);
    res.status(500).json({ error: "Failed to create appointment" });
  }
}

export async function getAppointments(req, res) {
  try {
    const appointments = await db("appointments").select("*");
    res.json(appointments);
  } catch (err) {
    console.error("Error fetching appointments:", err);
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
}
