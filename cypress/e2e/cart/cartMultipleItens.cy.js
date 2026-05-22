import cartPages from '../../pages/cartPages'

describe('Adicionando múltiplos itens', ()=>{

    beforeEach(()=>{
        cy.login()
    })

    it('CM01 - Adicionar múltiplos produtos diferentes ao carrinho', ()=>{
        const products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ]

        cy.addMultipleProducts(products)

        cartPages.validateBadge(products.length)
        cartPages.open()
        cartPages.validateProducts(products)


    })

    it('CM02 - Remover item específico mantendo os demais', ()=>{
        const products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ]
        const randomIndex = Math.floor(Math.random() * products.length)
        const product = products[randomIndex]

        cy.addMultipleProducts(products)

        cartPages.open()
        cartPages.removeProduct(product)

        cartPages.validateProducts(
            products.filter(p => p !== product)
        )

        cartPages.validateProductNotExists(product)
        cartPages.validateItemsCount(products.length - 1)

        
    })

    it('CM03 - Persistência do carrinho com múltiplos itens', ()=>{
        const products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ]

        cy.addMultipleProducts(products)

        cartPages.open()
        cartPages.continueShopping()
        cartPages.open()

        cartPages.validateUrl()
        cartPages.validateItemsCount(products.length)
        cartPages.validateProducts(products)
    })

})