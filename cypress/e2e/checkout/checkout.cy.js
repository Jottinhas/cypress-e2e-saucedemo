import cartPages from '../../pages/cartPages'
import checkoutPages from '../../pages/checkoutPages'
import { faker } from '@faker-js/faker'

describe('Checkout teste', ()=>{

    beforeEach(()=>{
        cy.login()
    })

    it('CH01 - Finalizar compra com sucesso', ()=>{
        const firstFirst = faker.person.firstName()
        const lastName = faker.person.lastName()
        const zipCode = faker.location.zipCode()
        const product = 'Sauce Labs Bolt T-Shirt'

        cy.addProductToCart(product)
        cartPages.open()
        checkoutPages.startCheckout()

        checkoutPages.fillForm({
            firstName: firstFirst,
            lastName: lastName,
            zipCode: zipCode
        })

        checkoutPages.continue()
        checkoutPages.finish()

        checkoutPages.validateSuccess()
        
    })

    it('CH02 - Checkout com campos vazios', ()=>{
        const product = 'Sauce Labs Bolt T-Shirt'

        cy.addProductToCart(product)

        cartPages.open()
        checkoutPages.startCheckout()

        checkoutPages.continue()

        checkoutPages.validateError()
        checkoutPages.validateErrorIcons(3)

    })

})