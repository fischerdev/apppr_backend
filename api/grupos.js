/**
 * FUNCOES QUE BUSCAM OS ORCAMENTOS NO BANCO
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 24/10/22
 */

const moment = require('moment')

module.exports = app => {

    const getGrupo = (req, res) => {

        app.db('grupo')
            .where({ empresa: req.params.loja })
            .then(grupo => res.json(grupo))
            .catch(err => res.status(400).json(err))
    }

    const getSubGrupo = (req, res) => {

        app.db('subgrupo')
            .where({ empresa: req.params.loja })
            .then(subgrupo => res.json(subgrupo))
            .catch(err => res.status(400).json(err))
    }
    
    //pega todos os grupos que contenha o grupo igual ao parametro passado
    const getSubGrupos = (req, res) => {

        app.db('subgrupo')
            .where({ grupo: req.params.grupo })
            .then(subgrupo => res.json(subgrupo))
            .catch(err => res.status(400).json(err))
    }

    return { getGrupo, getSubGrupo, getSubGrupos }
}