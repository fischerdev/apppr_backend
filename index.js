const express = require('express')
const app = express()
const db = require('./config/db') //knex que conecta o banco de dados
const consign = require('consign') //ajuda a carregar todos os modulos


//chamada express para usar imagens local no servidor
app.use(express.static('imgprodutos'));

consign()
    .include('./config/passport.js')
    .then('./config/middlewares.js')
    .then('./api')
    .then('./config/routes.js')
    .into(app)

app.db = db

app.listen(33061,
    //'192.168.1.200', nomero do ip de acesso
    //se for pelo localExpose setar para localhost
    () => {
    console.log('Backend executando...')
})