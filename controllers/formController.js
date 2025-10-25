import db from "../db.js";

export async function createForm(req, res) {
  try {
    const { form_type, submitted_by, status, data } = req.body;

    const [id] = await db("forms").insert({
      form_type,
      submitted_by,
      status,
      data: JSON.stringify(data),
    });

    res.status(201).json({ id });
  } catch (err) {
    console.error("Error creating form:", err);
    res.status(500).json({ error: "Failed to create form" });
  }
}

export async function getForms(req, res) {
  try {
    const forms = await db("forms").select("*");
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch forms" });
  }
}
