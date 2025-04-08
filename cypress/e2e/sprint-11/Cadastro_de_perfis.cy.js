describe('Cadastro de perfis', function () {
    beforeEach(function () {

        cy.visit(Cypress.env('RotaLogin'));
    });
    it('Verificar se usuário pasjusuario consegue autenticar', () => {
        cy.get('#username').type(Cypress.env('Campos'));
        cy.get('#password').type('user');
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
        cy.get('.logo-home').should('be.visible');
    });
    it('Verificar se usuário pasjbasico consegue autenticar', () => {
        cy.get('#username').type(Cypress.env('Zaccaro'));
        cy.get('#password').type('user');
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
        cy.get('.logo-home').should('be.visible');
    });
    it('Verificar se usuário pasjavancado consegue autenticar', () => {
        cy.get('#username').type(Cypress.env('Cividatti'));
        cy.get('#password').type('user');
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
        cy.get('.logo-home').should('be.visible');
    });
    it('Verificar se usuário pabrbasico consegue autenticar', () => {
        cy.get('#username').type(Cypress.env('Braian'));
        cy.get('#password').type('user');
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
        cy.get('.logo-home').should('be.visible');
    });
    it('Verificar se usuário pabravancado consegue autenticar', () => {
        cy.get('#username').type(Cypress.env('CPF'));
        cy.get('#password').type('user');
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
        cy.get('.logo-home').should('be.visible');
    });

});