export function up(knex) {
  return knex.schema.createTable("medical_records",(table) => {
    table.increments("id").primary();
    table.string("patient_id").notNullable();
    table.string("doctor_id").notNullable();
    table.string("patient_name").notNullable();
    table.string("doctor_name").notNullable();
    table.date("date").notNullable();
    table.text("diagnosis").notNullable();
    table.text("medications").notNullable(); // JSON or comma-separated
    table.text("instructions"); // dosage, frequency, duration
    table.enum("status", ["Active", "Expired", "Cancelled"]).defaultTo("Active");
    table.timestamps(true, true);
  });
};

export function down(knex) {
  return knex.schema.dropTableIfExists('medical_records');
};

