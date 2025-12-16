/**
 * MIGRATIONS PARA CRIAR A TABELA ORCAMENTOS
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 24/10/22
 */

// Cria a tabela
exports.up = function (knex, Promise) {
    return knex.schema.createTable('orcamentos', table => {
        table.increments('id').primary()
        table.integer('numero').notNull()
        table.string('data').notNull()
        table.string('tipo').notNull()
        table.string('fpgto').notNull()
        table.string('cliente').notNull()
        table.string('clientewhats').notNull()
        table.string('produtos').notNull()
        table.string('valortotal').notNull()
        table.string('porcdesc').notNull()
        table.string('valordesc').notNull()
        table.string('valorliq').notNull()
        table.string('condpgto').notNull()
        table.string('vendedor').notNull()
        table.string('user').notNull()
        table.string('inclusao').notNull()
        table.string('alteracao').notNull()
    })
};


// Dropa a tabela
exports.down = function (knex, Promise) {
    return knex.schema.dropTable('orcamentos')
};
