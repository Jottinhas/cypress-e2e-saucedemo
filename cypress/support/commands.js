// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('start', ()=>{
    cy.viewport(1440, 900)
    cy.visit('https://www.saucedemo.com')
})

Cypress.Commands.add('submitLoginForm', (email, password)=>{

    cy.get('#user-name').type(email)
    cy.get('#password').type(password)

    cy.get('input[type="submit"]').click()

})

Cypress.Commands.add('vizualiseProductDetails', (productName)=>{
    cy.contains('.inventory_item_name', productName)
            .click()

    
})

Cypress.Commands.add('addProductToCart', (productName)=>{
    cy.contains('.inventory_item_name', productName).click()

    cy.get('[data-test="add-to-cart"]').click()
    
})

Cypress.Commands.add('addMultipleProducts', (products)=>{
    cy.wrap(products).each((product)=>{
            cy.addProductToCart(product)
            cy.get('[data-test="back-to-products"]').click()
        })
})

// Helper

Cypress.Commands.add('login', ()=>{
    cy.start()
    cy.submitLoginForm('standard_user', 'secret_sauce')
})