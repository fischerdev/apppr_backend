/**
 * MIGRATIONS PARA CRIAR A TABELA DE USUARIOS
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

// Cria a tabela
exports.up = function (knex, Promise) {
    return knex.schema.createTable('users', table => {
        table.increments('id').primary()
        table.integer('loja').notNull()
        table.string('user').notNull().unique()
        table.string('password').notNull()
        table.string('nivel').notNull()
        table.decimal('desconto').notNull()
    })
};


// Dropa a tabela
exports.down = function (knex, Promise) {
    return knex.schema.dropTable('users')
};
