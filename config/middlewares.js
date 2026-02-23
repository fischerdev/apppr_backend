/**
 * MIDDWARES CHAMADOS EM TODAS REQUISICOES
 * Sequencias de chamadas para contruir o banco de dados
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

const bodyParser = require('body-parser')
const cors = require('cors')

module.exports = app => {
    app.use(bodyParser.json({ limit: '10mb' }))
    app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }))
    app.use(cors({
        origin: '*'
    }))
}