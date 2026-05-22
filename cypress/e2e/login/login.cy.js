import { faker } from '@faker-js/faker'

describe('Login', ()=>{

    beforeEach(()=>{
        cy.start()
    })

    it('LG01 - Login com credenciais válidas', ()=>{

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')

        cy.get('input[type="submit"]').click()

        cy.get('.app_logo')
            .should('be.visible')
            .and('contain', 'Swag Labs')

    })

    it('LG02 - Login com dados inválidos', ()=>{

        const fakeUser = faker.internet.userName()
        const fakePassword = faker.internet.password()

        cy.get('#user-name').type(fakeUser)
        cy.get('#password').type(fakePassword)
        cy.get('#login-button')
            .click()

        cy.contains('Epic sadface')
            .should('be.visible')

    })

    it('LG03 - Campos vazios', ()=>{

        cy.get('input[type="submit"]').click()

        cy.get('#user-name')
            .siblings("svg[data-icon='times-circle']")
            .should('be.visible')

        cy.get('[data-test="error"]')
            .should('contain', 'Username is required')

        cy.get('#password')
            .siblings("svg[data-icon='times-circle']")
            .should('be.visible')   

    })

    it('LG04 - Listagem de produto', ()=>{

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')

        cy.get('input[type="submit"]').click()
            
        cy.contains('.title', 'Products')
            .should('be.visible')

        cy.get('#inventory_container')
            .find('.inventory_item')
            .should('have.length.greaterThan', 0)
    })

})