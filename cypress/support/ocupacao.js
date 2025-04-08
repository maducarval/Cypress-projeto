Cypress.Commands.add('ocuparImovelCB', () => {
    cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
    cy.get('#cpf_servidor').clear().type(Cypress.env('Kenneth'), { delay: 100, force: true });

    cy.get('.col-md-4 > .input-group > .btn').click();
    cy.wait(500);
    cy.get(':nth-child(2) > .perfil-valor').should('be.visible');
    cy.get(':nth-child(2) > .perfil-valor').should('have.text', 'KENNETH WILLIAM CASTRO GOMES');

    cy.get('[data-cy="situacaoOcupacao"]').select('TPO');
    cy.get('[data-cy="dataOcupacao"]').type('10/01/2025');
    cy.get('[data-cy="entityCreateSaveButton"]').click();

    cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').should('have.class', 'btn-danger');
});
Cypress.Commands.add('ocuparImovel2CB', () => {
    cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
    cy.get('#cpf_servidor').clear().type('6996396', { delay: 100, force: true });

    cy.get('[data-cy="situacaoOcupacao"]').select('TPO');
    cy.get('[data-cy="dataOcupacao"]').type('15/02/2025');
    cy.get('[data-cy="entityCreateSaveButton"]').click();

    cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').should('have.class', 'btn-danger');
});