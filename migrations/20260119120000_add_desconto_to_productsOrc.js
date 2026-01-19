/**
 * MIGRATION PARA ADICIONAR COLUNA DE DESCONTO EM PRODUCTS_ORC
 * Permite armazenar desconto individual por produto no orçamento
 * Author: Sistema
 * Date: 19/01/2026
 */

// Adiciona coluna desconto
exports.up = function (knex) {
    return knex.schema.alterTable('productsOrc', table => {
        // Adiciona coluna de desconto (porcentagem) com valor padrão 0
        table.decimal('desconto', 5, 2).defaultTo(0).notNull();
    });
};

// Remove coluna desconto (rollback)
exports.down = function (knex) {
    return knex.schema.alterTable('productsOrc', table => {
        table.dropColumn('desconto');
    });
};
