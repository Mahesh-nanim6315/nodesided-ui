export function up(knex) {
  return knex.schema.alterTable('users', (table) => {
    table.string('role').notNullable().defaultTo('Patient');
  });
}

export function down(knex) {
  return knex.schema.alterTable('users', (table) => {
    table.dropColumn('role');
  });
}

