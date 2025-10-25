export function up(knex) {
  return knex.schema.createTable("forms", (table) => {
    table.increments("id").primary();
    table.string("form_type").notNullable();
    table.string("submitted_by").notNullable();
    table.timestamp("submitted_at").defaultTo(knex.fn.now());
    table.string("status").notNullable();
    table.json("data"); // dynamic form fields
  });
};

export function down(knex) {
  return knex.schema.dropTable("forms");
};
