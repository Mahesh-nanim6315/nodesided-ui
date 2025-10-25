export function up(knex) {
  return knex.schema.createTable("prescriptions", (table) => {
    table.increments("id").primary();
    table.string("record_id").notNullable(); // FK to medical_records
    table.string("patient_id").notNullable();
    table.string("doctor_id").notNullable();
    table.string("patient_name").notNullable();
    table.string("doctor_name").notNullable();
    table.date("date").notNullable();
    table.text("diagnosis").notNullable();
    table.json("medications").notNullable(); // Array of { name, dosage, frequency }
    table.text("instructions");
    table.enum("status", ["Active", "Expired", "Cancelled"]).defaultTo("Active");
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("prescriptions");
}

