exports.seed = async function(knex) {
  await knex('deliveries').del();
  await knex('deliveries').insert([
    {id:1, status:'pending', department:'University ICT', liters:100, priority:'high', date:'2025-09-01'},
    {id:2, status:'in_transit', department:'Registry', liters:50, priority:'medium', date:'2025-09-02'},
    {id:3, status:'delivered', department:'Library', liters:75, priority:'low', date:'2025-08-30'},
    {id:4, status:'pending', department:'COED', liters:60, priority:'high', date:'2025-09-02'}
  ]);
};
