/**
 * FUNCOES QUE BUSCAM OS ORCAMENTOS NO BANCO VIA KNEX
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 24/10/22
 */

module.exports = app => {

    const salvaOrcamento = (req, res) => {
        if (!req.body.numero || !req.body.vendedor || !req.body.produtos) {
            return res.status(400).send('Dados incompletos!!')
        }

        app.db('orcamentos')
            .insert(req.body)
            .then(_ => res.status(204).send())
            .catch(err => res.status(400).json(err))
        }
        

    const getOrcamentos = (req, res) => {       
        app.db('orcamentos')
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }
    

    const getOrcamentoNum = (req, res) => {       
        app.db('orcamentos')
            .where({ numero: req.params.numero })
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }

    const getOrcamentoUser = (req, res) => {        
        app.db('orcamentos')
            .where({ vendedor: req.params.user })
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }

    const getOrcamentoLoja = (req, res) => {        
        app.db('orcamentos')
            .where({ loja: req.params.loja })
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }

    const getOrcamentoLojaVendedor = (req, res) => {        
        app.db('orcamentos')
            .where({ loja: req.params.loja, vendedor: req.params.user })
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }

    const updateOrcamento = (req, res) => {   
        //console.log(req.params.user)
        app.db('orcamentos')
            .where({ numero: req.params.numero })
            .update(req.body)
            .then(_ => res.status(204).send())
            .catch(err => res.status(400).json(err))
        }

    const deletaOrc = (req, res) => {
        app.db('orcamentos')
            .where({ numero: req.params.numero })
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
    
    const getOrcamentoDataini = (req, res) => {        
        app.db('orcamentos')
            .where('data', '>=', req.params.dataini)
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }

    const getOrcamentoDatainiFin = (req, res) => {        
        app.db('orcamentos')
            .where('data', '>=', req.params.dataini)
            .where('data', '<=', req.params.datafin)
            .then(orcamentos => res.json(orcamentos))
            .catch(err => res.status(400).json(err))
        }
    

    return { salvaOrcamento, getOrcamentos, 
             getOrcamentoNum, getOrcamentoUser, 
             updateOrcamento, deletaOrc, getOrcamentoLoja, getOrcamentoLojaVendedor,
             getOrcamentoDataini, getOrcamentoDatainiFin }
}