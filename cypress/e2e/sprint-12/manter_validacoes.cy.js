describe('Manter validações', function () {
    context('Elo avançado', () =>{
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
        });
        it('Validar campos do imóveis', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="endereco"]').type('      ').should('have.class', 'ng-invalid');
            cy.get('[data-cy="numeroEndereco"]').type('      ').should('have.class', 'ng-invalid');
            cy.get('[data-cy="complemento"]').type('      ');
            cy.get('[data-cy="bairro"]').type('      ').should('have.class', 'ng-invalid');
            cy.get('[data-cy="cidade"]').type('      ').should('have.class', 'ng-invalid');
            cy.get('[data-cy="estado"]').type('      ').should('have.class', 'ng-invalid');
            cy.get('[data-cy="observacoes"]').type('      ');
        });   
    });
    context('Elo usuário', () => {
        beforeEach(function () {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
        });
        it('Validar campos da incrição', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').type('      ');
            cy.get('[data-cy="boletimDesligamento"]').type('      ');
            cy.get('[data-cy="boletimMovimentacao"]').should('have.class', 'ng-invalid');
        });
        it('Validar pendência da incrição', () => {
            cy.get('[data-cy="entityEditButton"]').click();
            cy.get('[data-cy="resolverPendenciaButton"]').click();
            cy.get('[data-cy="resolucao"]').type('      ');
            cy.get('.modal-footer').click();
            cy.get('[data-cy="resolucao"]').should('have.class', 'ng-invalid');
        });
    }); 
});