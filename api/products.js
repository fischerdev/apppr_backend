/**
 * FUNCOES QUE BUSCAM OS PRODUTOS NO BANCO
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 08/10/22
 */

const moment = require('moment')

module.exports = app => {
    
    //Função axios para pegar os produtos
    const getProducts = (req, res) => {

        app.db('products')
            .where({ loja: req.params.loja })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    const getProductsCode = (req, res) => {

        app.db('products')
            .where({ codigo: req.params.codigo, loja: req.params.loja })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    const getProductsDesc = (req, res) => {

        app.db('products')
            .where({ descricao: req.params.descricao, loja: req.params.loja })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    const getProductsGrupo = (req, res) => {

        app.db('products')
            .where({ grupo: req.params.grupo, loja: req.params.loja })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    const getProductsSubGrupo = (req, res) => {

        app.db('products')
            .where({ subgrupo: req.params.subgrupo, loja: req.params.loja })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    return { getProducts, getProductsCode,
             getProductsDesc, getProductsGrupo,
             getProductsSubGrupo }
}