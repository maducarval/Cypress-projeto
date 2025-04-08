import { faker } from '@faker-js/faker';

Cypress.Commands.add('Morador1', () => {
    cy.get('[data-cy="nomeCompleto"]').type(faker.random.words(4));
    cy.get('[data-cy="dataNascimento"]').type('15/02/1985');
    cy.get('[data-cy="cpf"]').type('123.456.789-09');
    cy.get('[data-cy="grauParentesco"]').type('ENTEADO');
    cy.get('[data-cy="isSigpes"]').check();
    cy.BotaoSalvar();
});

Cypress.Commands.add('Morador2', () => {
    cy.get('[data-cy="nomeCompleto"]').type(faker.random.words(4));
    cy.get('[data-cy="dataNascimento"]').type('22/07/1990');
    cy.get('[data-cy="cpf"]').type('987.654.321-00');
    cy.get('[data-cy="grauParentesco"]').type('COMPANHEIRA');
    cy.get('[data-cy="isSigpes"]').check();
    cy.BotaoSalvar();
});