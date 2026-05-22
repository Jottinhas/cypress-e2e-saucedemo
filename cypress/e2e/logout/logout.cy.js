describe('Logout', ()=>{

    beforeEach(()=>{
        cy.login()
    })

    it('CT11 - Logout', ()=>{
        cy.contains('button', 'Open Menu').click()

        cy.get('[data-test="logout-sidebar-link"]').click()

        cy.url().should('include', 'saucedemo.com')

        cy.get('[data-test="username"]')
            .should('be.visible')

        cy.get('[data-test="password"]')
            .should('be.visible')


        cy.get('[data-test="login-button"]')
            .should('be.visible')
            
            
    })

})