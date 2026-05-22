import cartPages from '../../pages/cartPages'

describe('Carrinho', ()=>{

    beforeEach(()=>{
        cy.login()
    })

    it('PR01 - Visualização de produto', ()=>{

        const product = 'Sauce Labs Bike Light'

        cy.vizualiseProductDetails(product)
        cy.url().should('include', '/inventory-item')

        cy.contains('[data-test="inventory-item-name"]', product)
            .should('be.visible')

        cy.get('[data-test="inventory-item-price"]')
            .should('be.visible')

    })

    it('CA01 - Adicionar produto no carrinho', () => {

        const product = 'Sauce Labs Bike Light'

        cy.addProductToCart(product)

        cartPages.open()

        cartPages.validateProductExists(product)
        cartPages.validateUrl()

})

    it('CA02 - Remover produtos do carrinho', () => {

        const product = 'Sauce Labs Bike Light'

        cy.addProductToCart(product)

        cartPages.open()

        cartPages.removeProduct(product)

        cartPages.validateProductNotExists(product)
        cartPages.validateEmptyBadge()

    })


    it('CA03 - Persistência dos produtos no carrinho', () => {

        const product = 'Sauce Labs Bike Light'

        cy.addProductToCart(product)

        cy.get('[data-test="back-to-products"]').click()

        cartPages.open()

        cartPages.validateUrl()
        cartPages.validateProductExists(product)

    })

})