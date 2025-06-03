Cypress.Commands.add('inscricaoComDependentes', () => {
    cy.loginDependentesSJ();
    cy.visit('/inscricao');
    cy.BotaoCriar()

    cy.get('[data-cy="boletimMovimentacao"]').type('123456789');
    cy.get('[data-cy="dataBoletimMovimentacao"]').type('10012003')
    cy.get('#omPrefeitura').type('pasj');
    cy.get('#ngb-typeahead-0-0').click();
    cy.get(':nth-child(2) > #omOrigem').type('pasj');
    cy.get('#ngb-typeahead-1-0 > ngb-highlight').click();
    cy.get('#omDestino').type('pasj');
    cy.get('ngb-highlight').click();
    cy.BotaoSalvar();
    cy.SucessoVisivel();
});