/**
 * FUNCOES QUE BUSCAM OS PRODUTOS DOS ORCAMENTOS NO BANCO
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.2
 * Date: 12/03/23
 */

const moment = require('moment')

module.exports = app => {
    
    const salvaProductsOrc = (req, res) => {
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

    const getProductsOrcByOrcamento = (req, res) => {
        app.db('productsOrc')
            .where({ orcamento: req.params.orcamento })
            .then(products => res.json(products))
            .catch(err => res.status(400).json(err))
    }

    const salvaProductsOrcBatch = async (req, res) => {
        const { orcamento, produtos } = req.body

        if (!orcamento || !produtos || !Array.isArray(produtos) || produtos.length === 0) {
            return res.status(400).json({ erro: 'Dados incompletos. Necessario: orcamento e produtos[]' })
        }

        if (produtos.length > 200) {
            return res.status(400).json({ erro: 'Maximo de 200 produtos por orcamento' })
        }

        const dadosParaInserir = produtos.map(p => ({
            orcamento,
            quant: p.quant,
            codigo: p.codigo,
            imagem: p.imagem,
            loja: p.loja,
            descricao: p.descricao,
            marca: p.marca,
            moeda: p.moeda,
            valor: p.valor,
            grupo: p.grupo,
            subgrupo: p.subgrupo,
            desconto: p.desconto || 0,
            desconto_abs: p.desconto_abs || 0,
        }))

        try {
            await app.db('productsOrc').insert(dadosParaInserir)
            res.status(201).json({ sucesso: true, produtosInseridos: produtos.length })
        } catch(err) {
            console.error('Erro ao inserir produtos em lote:', err.message)
            res.status(400).json({ erro: err.message, codigo: err.code })
        }
    }

    const syncProductsOrc = async (req, res) => {
        const orcamento = req.params.orcamento
        const { produtos } = req.body

        if (!produtos || !Array.isArray(produtos)) {
            return res.status(400).json({ erro: 'Dados incompletos. Necessario: produtos[]' })
        }

        const trx = await app.db.transaction()

        try {
            await trx('productsOrc').where({ orcamento }).del()

            if (produtos.length > 0) {
                const dadosParaInserir = produtos.map(p => ({
                    orcamento,
                    quant: p.quant,
                    codigo: p.codigo,
                    imagem: p.imagem,
                    loja: p.loja,
                    descricao: p.descricao,
                    marca: p.marca,
                    moeda: p.moeda,
                    valor: p.valor,
                    grupo: p.grupo,
                    subgrupo: p.subgrupo,
                    desconto: p.desconto || 0,
                    desconto_abs: p.desconto_abs || 0,
                }))

                await trx('productsOrc').insert(dadosParaInserir)
            }

            await trx.commit()
            res.status(200).json({ sucesso: true, produtosSincronizados: produtos.length })
        } catch(err) {
            await trx.rollback()
            console.error('Erro ao sincronizar produtos:', err.message)
            res.status(400).json({ erro: err.message, codigo: err.code })
        }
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

    return {
        salvaProductsOrc,
        salvaProductsOrcBatch,
        getProductsOrc,
        getProductsOrcByOrcamento,
        updateProductsOrc,
        syncProductsOrc,
        deleteProductsOrc,
    }
}