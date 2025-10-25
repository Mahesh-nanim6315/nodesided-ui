import knex from "../db.js";

export const getAllDoctors = async (req, res) => {
  const doctors = await knex("doctors").select("*");
  res.json(doctors);
};

export const createDoctor = async (req, res) => {
  const [id] = await knex("doctors").insert(req.body).returning("id");
  res.status(201).json({ id });
};

export const updateDoctor = async (req, res) => {
  await knex("doctors").where("id", req.params.id).update(req.body);
  res.json({ message: "Doctor updated" });
};

export const deleteDoctor = async (req, res) => {
  await knex("doctors").where("id", req.params.id).del();
  res.json({ message: "Doctor deleted" });
};
