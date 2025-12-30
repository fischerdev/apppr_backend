/**
 * MIGRATION PARA ADICIONAR CONSTRAINT UNIQUE NO NUMERO DO ORCAMENTO
 * Previne duplicação de números de orçamento quando múltiplos usuários
 * criam orçamentos simultaneamente
 * Author: Cursor AI Assistant
 * Date: 19/12/2024
 */

// Adiciona constraint UNIQUE
exports.up = function (knex) {
    return knex.schema.alterTable('orcamentos', table => {
        // Adiciona constraint UNIQUE no campo numero
        table.unique('numero');
    });
};

// Remove constraint UNIQUE (rollback)
exports.down = function (knex) {
    return knex.schema.alterTable('orcamentos', table => {
        // Remove a constraint UNIQUE
        table.dropUnique('numero');
    });
};

