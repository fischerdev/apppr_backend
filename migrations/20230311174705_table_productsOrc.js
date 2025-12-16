/**
 * MIGRATIONS PARA CRIAR A TABELA DE PRODUTOS DE ORCAMENTOS
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 11/03/23
 */

// Cria a tabela
exports.up = function (knex, Promise) {
    return knex.schema.createTable('productsOrc', table => {
        table.increments('id').primary()
        table.integer('orcamento').notNull()
        table.integer('quant').notNull()
        table.string('codigo').notNull()
        table.string('imagem').notNull()
        table.integer('loja').notNull()
        table.string('descricao').notNull()
        table.string('marca').notNull()
        table.string('moeda').notNull()
        table.decimal('valor').notNull()
        table.string('grupo').notNull()
        table.string('subgrupo').notNull()
    })
};


// Dropa a tabela
exports.down = function (knex, Promise) {
    return knex.schema.dropTable('productsOrc')
};
