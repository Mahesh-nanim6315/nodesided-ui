export function up(knex) {
  return knex.schema.createTable("patients", (table) => {
    table.increments("id").primary();
    table.string("full_name").notNullable();
    table.integer("age");
    table.string("gender");
    table.string("address");
    table.string("referred_by_doctor");
    table.date("date_of_entry");
    table.enum("status", ["In Treatment", "Discharged"]).defaultTo("In Treatment");
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("patients");
}

