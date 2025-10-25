import db from "../db.js";


export const createNotify = async (req, res) => {
  const userId = req.user.id;
  const notifications = await db("notifications")
    .where({ user_id: userId })
    .orderBy("created_at", "desc")
    .limit(20);
  res.json({ notifications });
};



export const sentNotify = async (req, res) => {
  const { user_id, message } = req.body;
  await db("notifications").insert({ user_id, message });
  res.json({ message: "Notification sent" });
};

