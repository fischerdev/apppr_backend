/**
 * GERACAO DE SENHAS E ACESSOS DOS USUARIOS
 * Salva os dados do usuário no banco
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.2
 * Date: 09/10/22
 */

const bcrypt = require('bcrypt-nodejs') // Metodo de criptografia

module.exports = app => {
    const obterHash = (password, callback) => {
        bcrypt.genSalt(84, (err, salt) => {
            bcrypt.hash(password, salt, null, (err, hash) => callback(hash))
        })
    }

    const save = (req, res) => {
        obterHash(req.body.password, hash => {
            const password = hash

            app.db('users')
                .insert({ 
                    loja: req.body.loja,
                    email: req.body.email.toLowerCase(),
                    nivel: req.body.nivel.toLowerCase(),
                    password
                })
                .then(_ => res.status(204).send())
                .catch(err => res.status(400).json(err))
        })
    }

    const getUser = (req, res) => {

        app.db('users')
            //.where({ user: req.params.user })
            .then(users => res.json(users))
            .catch(err => res.status(400).json(err))
    }

    const getUserLoja = (req, res) => {

        app.db('users')
            .where({ loja: req.params.loja })
            .then(users => res.json(users))
            .catch(err => res.status(400).json(err))
    }    

    return { save, getUser, getUserLoja } //funcao acessada atraves de URL
}