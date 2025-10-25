export function up(knex) {
  return knex.schema.createTable("appointments",(table) => {
    table.increments("id").primary();
    table.string("full_name").notNullable();
    table.string("gender").notNullable();
    table.string("phone").notNullable();
    table.integer("age").notNullable();
    table.string("referred_by_doctor").notNullable();
    table.string("assigned_doctor").notNullable();
    table.date("appointment_date").notNullable();
    table.string("status").notNullable();
    table.timestamps(true, true);
  });
};

export function down(knex) {
  return knex.schema.dropTable("appointments");
};

