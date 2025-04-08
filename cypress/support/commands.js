Cypress.Commands.add('BotaoCriar', () => {
    cy.get('[data-cy="entityCreateButton"]').click();
});
Cypress.Commands.add('BotaoSalvar', () => {
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});
Cypress.Commands.add('SucessoVisivel', () => {
    cy.get('jhi-alert').should('be.visible');
});
Cypress.Commands.add('esperarCarregamento', () => {
    cy.get('.loading-overlay', { timeout: 20000 }).should('not.exist'); 
});
