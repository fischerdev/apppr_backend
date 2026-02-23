/**
 * ROTAS DE ACESSOS DA API
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

module.exports = app => {
    app.post('/signup', app.api.user.save)
    app.post('/signin', app.api.auth.signin)

    app.route('/users')
        .all(app.config.passport.authenticate())
        .get(app.api.user.getUser)

    app.route('/:loja/users')
        .all(app.config.passport.authenticate())
        .get(app.api.user.getUserLoja)

    app.route('/:loja/products')
        .all(app.config.passport.authenticate())
        .get(app.api.products.getProducts)

    app.route('/:loja/products/:codigo')
        .all(app.config.passport.authenticate())
        .get(app.api.products.getProductsCode)
    
    app.route('/:loja/products/desc/:descricao')
        .all(app.config.passport.authenticate())
        .get(app.api.products.getProductsDesc)

    app.route('/:loja/products/grupo/:grupo')
        .all(app.config.passport.authenticate())
        .get(app.api.products.getProductsGrupo)

    app.route('/:loja/products/:grupo/:subgrupo')
        .all(app.config.passport.authenticate())
        .get(app.api.products.getProductsSubGrupo)

    app.route('/:loja/grupos')
        .all(app.config.passport.authenticate())
        .get(app.api.grupos.getGrupo)

    // app.route('/:loja/grupos/subgrupos/')
    //     .all(app.config.passport.authenticate())
    //     .get(app.api.grupos.getSubGrupo)
    
    app.route('/:grupo/subgrupos')
        .all(app.config.passport.authenticate())
        .get(app.api.grupos.getSubGrupos)
    
    app.route('/orcamentos/')
        .all(app.config.passport.authenticate())
        .post(app.api.orcamentos.salvaOrcamento)

    app.route('/orcamentos/')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentos)

    app.route('/orcamentos/num/:numero')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoNum)
        .put(app.api.orcamentos.updateOrcamento)
        .delete(app.api.orcamentos.deletaOrc)

    app.route('/orcamentos/usuario/:user')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoUser)


    app.route('/orcamentos/loja/:loja')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoLoja)    

    app.route('/orcamentos/:loja/:user')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoLojaVendedor)   
        
    app.route('/orcamentos/:dataini')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoDataini)    

    app.route('/orcamentos/:dataini/:datafin')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoDatainiFin)  
        
    app.route('/orcamentos/:loja/:dataini/:datafin')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoDatainiFin)    

    app.route('/orcamentos/:user/:dataini/:datafin')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoDatainiFin)    

    app.route('/orcamentos/:loja/:user/:dataini/:datafin')
        .all(app.config.passport.authenticate())
        .get(app.api.orcamentos.getOrcamentoDatainiFin)    


    app.route('/empresa/')
        .all(app.config.passport.authenticate())
        .get(app.api.empresa.getEmpresas)

    app.route('/empresa/:loja')
        .all(app.config.passport.authenticate())
        .get(app.api.empresa.getEmpresa)

    app.route('/productsOrc/')
        .all(app.config.passport.authenticate())
        .post(app.api.productsOrc.salvaProductsOrc)

    app.route('/productsOrc/batch')
        .all(app.config.passport.authenticate())
        .post(app.api.productsOrc.salvaProductsOrcBatch)

    app.route('/productsOrc/batch/:orcamento')
        .all(app.config.passport.authenticate())
        .put(app.api.productsOrc.syncProductsOrc)

    app.route('/productsOrc/orcamento/:orcamento')
        .all(app.config.passport.authenticate())
        .get(app.api.productsOrc.getProductsOrcByOrcamento)

    app.route('/productsOrc/:orcamento/:codigo')
        .all(app.config.passport.authenticate())
        .get(app.api.productsOrc.getProductsOrc)
        .put(app.api.productsOrc.updateProductsOrc)

    app.route('/productsOrc/:orcamento')
        .all(app.config.passport.authenticate())
        .delete(app.api.productsOrc.deleteProductsOrc)
}