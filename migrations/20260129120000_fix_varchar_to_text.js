/**
 * MIGRATION PARA ALTERAR CAMPOS VARCHAR(255) PARA TEXT
 * Resolve erro ao salvar orcamentos com muitos produtos ou caminhos de imagem longos
 * Date: 29/01/2026
 */

exports.up = function (knex) {
    return knex.schema
        .alterTable('products', table => {
            table.text('imagem').notNull().alter();
        })
        .alterTable('productsOrc', table => {
            table.text('imagem').notNull().alter();
        })
        .alterTable('orcamentos', table => {
            table.text('produtos').notNull().alter();
            table.text('condpgto').notNull().alter();
        });
};

exports.down = function (knex) {
    return knex.schema
        .alterTable('products', table => {
            table.string('imagem').notNull().alter();
        })
        .alterTable('productsOrc', table => {
            table.string('imagem').notNull().alter();
        })
        .alterTable('orcamentos', table => {
            table.string('produtos').notNull().alter();
            table.string('condpgto').notNull().alter();
        });
};
