export function up(knex) {
  return knex.schema.createTable("doctors", (table) => {
    table.increments("id").primary();
    table.string("full_name").notNullable();
    table.string("gender");
    table.string("phone");
    table.string("email");
    table.string("education");
    table.string("specialist");
    table.timestamps(true, true);
  });
}
export function down(knex) {
  return knex.schema.dropTableIfExists("doctors");
}
