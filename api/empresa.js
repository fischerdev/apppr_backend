/**
 * FUNCOES QUE BUSCAM OS DADOS DA EMPRESA NO BANCO PARA IMPRIMIR NO PDF
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 12/03/23
 */

module.exports = app => {

    const getEmpresas = (req, res) => {

        app.db('empresa')
            .then(empresa => res.json(empresa))
            .catch(err => res.status(400).json(err))
    }    

    const getEmpresa = (req, res) => {

        app.db('empresa')
            .where({ loja: req.params.loja })
            .then(empresa => res.json(empresa))
            .catch(err => res.status(400).json(err))
    }    

    return { getEmpresas, getEmpresa }
}