class CartPages {

    open() {
        cy.get('[data-test="shopping-cart-link"]').click()
    }

    continueShopping() {
        cy.get('[data-test="continue-shopping"]').click()
    }

    removeProduct(product) {
        cy.contains('.cart_item', product)
            .within(() => {
            cy.get('button').click()
        })
    }

    validateProductExists(product) {
        cy.contains('.cart_item', product).should('be.visible')
    }

    validateProductNotExists(product) {
        cy.contains('.cart_item', product).should('not.exist')
    }

    validateProducts(products) {
        products.forEach(product => {
            cy.contains('.cart_item', product).should('exist')
        })
    }

    validateItemsCount(count) {
        cy.get('.cart_item').should('have.length', count)
    }

    validateBadge(count) {
        cy.get('[data-test="shopping-cart-badge"]')
            .should('have.text', String(count))
    }

    validateEmptyBadge() {
        cy.get('.shopping_cart_badge').should('not.exist')
    }

    validateUrl() {
        cy.url().should('include', '/cart')
    }

}

export default new CartPages()