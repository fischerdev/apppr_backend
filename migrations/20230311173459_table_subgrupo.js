/**
 * MIGRATIONS PARA CRIAR A TABELA DE SUBGRUPOS
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 11/03/23
 */

// Cria a tabela
exports.up = function (knex, Promise) {
    return knex.schema.createTable('subgrupo', table => {
        table.increments('id').primary()
        table.string('grupo').notNull()
        table.string('empresa').notNull()
        table.string('descricao').notNull()
    })
};


// Dropa a tabela
exports.down = function (knex, Promise) {
    return knex.schema.dropTable('subgrupo')
};
