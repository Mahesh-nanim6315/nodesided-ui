export function up(knex) {
  return knex.schema.createTable("careplans", (table) => {
    table.increments("id").primary();
    table.string("patient_name").notNullable();
    table.string("doctor_name").notNullable();
    table.string("diagnosis").notNullable();
    table.date("start_date").notNullable();
    table.date("end_date").notNullable();
    table.string("status").notNullable(); // "active", "completed", "cancelled"
    table.timestamps(true, true);
  });
};

export function down(knex) {
  return knex.schema.dropTable("careplans");
};
