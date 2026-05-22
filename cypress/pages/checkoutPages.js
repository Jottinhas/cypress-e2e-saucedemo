class CheckoutPage {

    startCheckout() {
        cy.contains('button', 'Checkout').click()
    }

    fillForm({ firstName, lastName, zipCode }) {
        cy.get('[data-test="firstName"]').type(firstName)
        cy.get('[data-test="lastName"]').type(lastName)
        cy.get('[data-test="postalCode"]').type(zipCode)
    }

    continue() {
        cy.get('[data-test="continue"]').click()
    }

    finish() {
        cy.get('[data-test="finish"]').click()
    }

    validateSuccess() {
        cy.contains('Checkout: Complete!').should('be.visible')
        cy.get('[data-test="pony-express"]').should('be.visible')
        cy.get('.complete-header').should('be.visible')
    }

    validateError() {
        cy.get('[data-test="error"]').should('be.visible')
    }

    validateErrorIcons(count) {
        cy.get('[data-icon="times-circle"]').should('have.length', count)
    }

}

export default new CheckoutPage()