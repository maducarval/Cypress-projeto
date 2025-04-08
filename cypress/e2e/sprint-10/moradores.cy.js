describe('Moradores', function () {
    beforeEach(function () {
        cy.loginDependentesSJ();
        cy.visit('/moradores');
    });
    it('Criação de dois moradores', () => {
        for (let i = 1; i <= 2; i++) {
            cy.BotaoCriar().click();
            cy[`Morador${i}`]();
        cy.SucessoVisivel();
        }
    });
    it('Campo de Nome completo obrigatório', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="nomeCompleto"]').should('have.class', 'ng-invalid');
        cy.BotaoSalvar().should('be.disabled');
    });
    it('Campo de Data de Nascimento com preenchimento obrigatório', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="dataNascimento"]').should('have.class', 'ng-invalid');
        cy.BotaoSalvar().should('be.disabled');
    });
    it('Campo de Data de Nascimento com mascara de preenchimento', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="dataNascimento"]').type('24012025').should('have.value', '24/01/2025');
    });
    it('Campo de CPF com preenchimento obrigatório', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="cpf"]').should('have.class', 'ng-invalid');
        cy.BotaoSalvar().should('be.disabled');
    });
    it('Campo de CPF com validação para CPF completo', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="cpf"]').type(Cypress.env('CPF'));
        cy.get('#field_cpf').should('not.have.class', 'ng-invalid');
    });
    it('Campo de CPF com validação para CPF incompleto', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="cpf"]').type(Cypress.env('CPFi'));
        cy.get('#field_cpf').should('have.class', 'ng-invalid');
    });
    it('Campo de CPF com validação para CPF inválido', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="cpf"]').type('123.456.789-00');
        cy.get('#field_cpf').should('have.class', 'ng-invalid');
    });
    it('Campo de CPF com mascara de preenchimento', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="cpf"]').type('12345678900').should('have.value', '123.456.789-00');
    });
    it('Grau de parentesco com preenchimento obrigatório', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="grauParentesco"]').should('have.class', 'ng-invalid');
        cy.BotaoSalvar().should('be.disabled');
    });
    it('Dependente do sigpes checkbox', () => {
        cy.BotaoCriar().click();
        cy.get('[data-cy="isSigpes"]').check()
        cy.get('[data-cy="isSigpes"]').should('be.checked');
    });
    it('Função de Visualizar funcionando', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
        cy.get('.row-md > :nth-child(1) > span').contains('Código');
        cy.get('.row-md > :nth-child(1)').should('have.css', 'display', 'block')
    });
    it('Função de Editar funcionando', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.get('[data-cy="nomeCompleto"]').type('ana claudia marinho lacerda');
        cy.get('[data-cy="cpf"]').type('123.456.789-09');
        cy.BotaoSalvar().click();

    cy.SucessoVisivel();
    });
    it.only('Função de Apagar funcionando', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDeleteButton"]').click();

        cy.get('[data-cy="entityConfirmDeleteButton"]').click();

    cy.SucessoVisivel();
    });
});