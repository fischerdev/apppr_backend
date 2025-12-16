/**
 * FUNCOES QUE BUSCAM OS PRODUTOS DOS ORCAMENTOS NO BANCO
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 12/03/23
 */

const moment = require('moment')

module.exports = app => {
    
    const salvaProductsOrc = (req, res) => {
        // if (!req.body.numero || !req.body.vendedor || !req.body.produtos) {
        //     return res.status(400).send('Dados incompletos!!')
        // }
        //console.log(req.body)
        app.db('productsOrc')
            .insert(req.body)
            .then(_ => res.status(204).send())
            .catch(err => res.status(400).json(err))
    }

    const getProductsOrc = (req, res) => {
        app.db('productsOrc')
            .where({ orcamento: req.params.orcamento, codigo: req.params.codigo })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }  

    const updateProductsOrc = (req, res) => {
        app.db('productsOrc')
            .where({ orcamento: req.params.orcamento, codigo: req.params.codigo })
            .update(req.body)
            .then(_ => res.status(204).send())
            .catch(err => res.status(400).json(err))
    }  
    
    const deleteProductsOrc = (req, res) => {
        app.db('productsOrc')
            .where({ orcamento: req.params.orcamento })
            .del()
            .then(rowsDeleted => {
                if (rowsDeleted > 0) {
                    res.status(204).send()
                } else {
                    const msg = `Não foi encontrada orçamento com numero ${req.params.numero}.`
                    res.status(400).send(msg)
                }
            })
            .catch(err => res.status(400).json(err))
    }  

    return { salvaProductsOrc, getProductsOrc, updateProductsOrc, deleteProductsOrc }
}