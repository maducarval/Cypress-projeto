Cypress.Commands.add('BotaoCriar', () => {
  return cy.get('[data-cy="entityCreateButton"]');
});

Cypress.Commands.add('BotaoSalvar', () => {
  return cy.get('[data-cy="entityCreateSaveButton"]');
});
Cypress.Commands.add('SucessoVisivel', () => {
    return cy.get('[data-cy="entityCreateSaveButton"]').should('be.visible');
});