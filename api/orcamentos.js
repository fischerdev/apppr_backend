/**
 * FUNCOES QUE BUSCAM OS ORCAMENTOS NO BANCO VIA KNEX
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 24/10/22
 */

module.exports = app => {

    const salvaOrcamento = async (req, res) => {
        if (!req.body.vendedor || !req.body.produtos) {
            return res.status(400).send('Dados incompletos!!')
        }

        // Inicia transação para garantir atomicidade
        const trx = await app.db.transaction();
        
        try {
            // Busca o próximo número de orçamento de forma atômica
            // forUpdate() aplica lock pessimista (FOR UPDATE no MySQL)
            const result = await trx('orcamentos')
                .max('numero as maxNum')
                .forUpdate();
            
            const maxNumero = result[0];
            const proximoNumero = (maxNumero.maxNum || 0) + 1;
            
            // Insere o orçamento com o número calculado
            await trx('orcamentos').insert({
                ...req.body,
                numero: proximoNumero
            });
            
            // Confirma a transação
            await trx.commit();
            
            // Retorna o número gerado para o frontend
            res.status(201).json({ numero: proximoNumero });
            
        } catch(err) {
            // Desfaz a transação em caso de erro
            await trx.rollback();
            
            // Verifica se é erro de duplicação (código MySQL)
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ 
                    error: 'Número de orçamento já existe. Tente novamente.' 
                });
            }
            
            console.error('Erro ao salvar orçamento:', err);
            res.status(400).json(err);
        }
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