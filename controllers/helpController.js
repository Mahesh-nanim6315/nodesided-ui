import db from "../db.js";

export async function createHelpTicket(req, res) {
  try {
    const { subject, description, submitted_by, status, priority } = req.body;

    const [id] = await db("help").insert({
      subject,
      description,
      submitted_by,
      status,
      priority
    });

    res.status(201).json({ id });
  } catch (err) {
    console.error("Error creating help ticket:", err);
    res.status(500).json({ error: "Failed to create help ticket" });
  }
}

export async function getHelpTickets(req, res) {
  try {
    const tickets = await db("help").select("*");
    res.json(tickets);
  } catch (err) {
    console.error("Error fetching help tickets:", err);
    res.status(500).json({ error: "Failed to fetch help tickets" });
  }
}
