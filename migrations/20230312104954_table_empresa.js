/**
 * MIGRATIONS PARA CRIAR A TABELA DADOS EMPRESA PARA SAIR NO ORCAMENTO PDF
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 12/03/23
 */

// Cria a tabela
exports.up = function (knex, Promise) {
    return knex.schema.createTable('empresa', table => {
        table.increments('id').primary()
        table.integer('loja').notNull()
        table.string('nome').notNull()
        table.string('endereco').notNull()
        table.string('bairro').notNull()
        table.string('cidade').notNull()
        table.string('estado').notNull()
        table.string('cep').notNull()
        table.string('telefone').notNull()
        table.string('celular').notNull()
        table.string('email').notNull()
    })
};


// Dropa a tabela
exports.down = function (knex, Promise) {
    return knex.schema.dropTable('empresa')
};
