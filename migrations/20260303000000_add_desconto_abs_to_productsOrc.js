exports.up = function (knex) {
    return knex.schema.alterTable('productsOrc', table => {
        // Desconto absoluto em valor monetário (ex: 425000 Guaranis).
        // Permite recalcular o valor final com precisão exata, sem depender
        // do percentual arredondado pela coluna desconto DECIMAL(5,2).
        table.decimal('desconto_abs', 15, 2).defaultTo(0).notNull();
    });
};

exports.down = function (knex) {
    return knex.schema.alterTable('productsOrc', table => {
        table.dropColumn('desconto_abs');
    });
};
