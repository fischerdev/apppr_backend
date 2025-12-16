/**
 * AUTENTICACAO DO USUARIO NO BANCO
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

const { authSecret } = require('../.env')
const jwt = require('jwt-simple')
const bcrypt = require('bcrypt-nodejs')

module.exports = app => {
    const signin = async (req, res) => {
        // if (!req.body.conexao || !req.body.loja || !req.body.user || !req.body.password) {
        //     return res.status(400).send('Loja não informada')
        // }

        const user = await app.db('users')
             //sempre nome de usuario em minuscula no banco
            .whereRaw("LOWER(user) = LOWER(?)", req.body.user)
            .where({ loja: req.body.loja })
            .first()


        if (user) {     
            if (req.body.loja != user.loja) {
                return res.status(400).send('Verifique a loja, você não tem acesso a loja selecionada')
            }

            if (req.body.password != user.password) {
                return res.status(401).send('A senha informada é inválida!')
            }

            const payload = {
                id: user.id,
                loja: user.loja,
                user: user.user,
            }

            res.json({
                loja: user.loja,
                user: user.user,
                token: jwt.encode(payload, authSecret),
                desconto: user.desconto,
                nivel: user.nivel,
            })
            
        } else {
            res.status(400).send('Usuário inválido ou não cadastrado.')
        }
    }

    return { signin }
}