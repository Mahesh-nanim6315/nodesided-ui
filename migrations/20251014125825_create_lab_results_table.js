export function up(knex) {
  return knex.schema.createTable('lab_results',(table) => {
    table.increments('id').primary();
    table.string('patient_id').notNullable();
    table.string('doctor_id').notNullable();
    table.string('patient_name').notNullable();
    table.string('test_name').notNullable();
    table.string('result').notNullable();
    table.enum('status', ['Pending', 'Completed', 'Abnormal']).notNullable();
    table.date('date').notNullable();
    table.timestamps(true, true); // created_at and updated_at
  });
};

export function down(knex) {
  return knex.schema.dropTableIfExists('lab_results');
};

