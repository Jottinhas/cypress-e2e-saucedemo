import cartPages from '../../pages/cartPages'
import checkoutPages from '../../pages/checkoutPages'
import { faker } from '@faker-js/faker'
import { PRODUCTS } from '../../fixtures/products'

describe('Checkout com vários itens', ()=>{

    beforeEach(()=>{
        cy.login()
    })

it('CHM01 - Checkout com validação completa de valores', () => {

    const firstFirst = faker.person.firstName()
    const lastName = faker.person.lastName()
    const zipCode = faker.location.zipCode()

    cy.addMultipleProducts(PRODUCTS)

    let prices = []

    PRODUCTS.forEach(product => {
        cy.contains('.inventory_item', product)
        .find('.inventory_item_price')
        .invoke('text')
        .then(priceText => {
            const value = parseFloat(priceText.replace('$', ''))
            prices.push(value)
        })
    })

    cartPages.open()

    checkoutPages.startCheckout()

    checkoutPages.fillForm({
        firstName: firstFirst,
        lastName: lastName,
        zipCode: zipCode
    })

    checkoutPages.continue()

    cy.then(() => {
    const expectedSubtotal = prices.reduce((acc, p) => acc + p, 0)

        cy.get('.summary_subtotal_label')
            .invoke('text')
            .then(text => {
                const subtotal = parseFloat(text.replace('Item total: $', ''))
                expect(subtotal).to.eq(expectedSubtotal)
        })

        cy.get('.summary_tax_label')
        .invoke('text')
        .then(text => {
            const tax = parseFloat(text.replace('Tax: $', ''))

            const expectedTax = expectedSubtotal * 0.08

            expect(tax).to.be.closeTo(expectedTax, 0.01)
        })

    cy.get('.summary_total_label')
        .invoke('text')
        .then(text => {
            const total = parseFloat(text.replace('Total: $', ''))

            const expectedTax = expectedSubtotal * 0.08
            const expectedTotal = expectedSubtotal + expectedTax

            expect(total).to.be.closeTo(expectedTotal, 0.01)
        })
    })

    checkoutPages.finish()
    checkoutPages.validateSuccess()

})

})