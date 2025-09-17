exports.up = function(knex) {
  return knex.schema
    .createTable('deliveries', function(table) {
      table.increments('id').primary();
      table.string('status').notNullable(); // pending, in_transit, delivered
      table.string('department').notNullable();
      table.integer('liters').notNullable();
      table.string('priority').notNullable();
      table.date('date').notNullable();
      table.timestamps(true, true);
    });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('deliveries');
};
