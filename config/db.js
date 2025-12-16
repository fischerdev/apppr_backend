/**
 * ARQUIVO DE INICIALIZACAO DO KNEX
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

const config = require('../knexfile.js')
const knex = require('knex')(config)

// Inicia as migrations
knex.migrate.latest([config])
module.exports = knex

