export function up(knex) {
  return knex.schema.createTable("reset_tokens", (table) => {
    table.increments("id").primary();
    table.integer("user_id").unsigned().notNullable()
      .references("id").inTable("users").onDelete("CASCADE");
    table.string("token").notNullable();
    table.timestamp("expires_at").notNullable();
  });
}

export function down(knex) {
  return knex.schema.dropTable("reset_tokens");
}
