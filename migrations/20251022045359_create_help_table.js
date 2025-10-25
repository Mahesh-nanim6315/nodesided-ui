export function up(knex) {
  return knex.schema.createTable("help", (table) => {
    table.increments("id").primary();
    table.string("subject").notNullable();
    table.text("description").notNullable();
    table.string("submitted_by").notNullable();
    table.timestamp("submitted_at").defaultTo(knex.fn.now());
    table.string("status").notNullable(); // "open", "in_progress", "resolved"
    table.string("priority").notNullable(); // "low", "medium", "high"
  });
};

export function down(knex) {
  return knex.schema.dropTable("help");
};

