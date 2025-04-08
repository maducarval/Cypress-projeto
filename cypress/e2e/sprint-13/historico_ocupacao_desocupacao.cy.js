describe('Histórico de Ocupações e Desocupações de um Imóvel', function () {
    context('Elo Executivo Avançado', () => {
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
        });
        it('Dentro do visualizar cada imóvel ter o botão "Ver Histórico"', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
        });
        it('Possui as colunas Nome do Militar, CPF do Militar, Data de Início da Ocupação, Data de Desocupação', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.table-light > tr > :nth-child(1)').contains('Servidor').should('be.visible');
            cy.get('.table-light > tr > :nth-child(2)').contains('CPF').should('be.visible');
            cy.get('.table-light > tr > :nth-child(4)').contains('Data Ocupação').should('be.visible');
            cy.get('.table-light > tr > :nth-child(5)').contains('Data Desocupação').should('be.visible');
        });
        it('Exibir dados corretos no histórico de ocupações', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.ocupacaoAtual > :nth-child(1)').should('be.visible');
            cy.get(':nth-child(1) > .fw-bolder').contains('Servidor').should('be.visible')
        });
        it('Verificar exibição de múltiplas ocupações passadas', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('tbody > :nth-child(1) > :nth-child(1)').should('be.visible');
            cy.get('tbody > :nth-child(2) > :nth-child(1)').should('be.visible');
        });
        it('Verificar exibição de tabela vazia para imóvel sem ocupação registrada', () => {
            cy.get(':nth-child(2) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.text-danger').contains('Não Existe Ocupante Atual').should('be.visible');
        })
    });
    context('Elo Usuário Básico', () => {
        beforeEach(function () {
            cy.loginSemDependentesSJ();
            cy.visit('/imovel');
        });
        it('Visualizar Histórico', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('tbody > :nth-child(1) > :nth-child(1)').should('be.visible');
            cy.get('tbody > :nth-child(2) > :nth-child(1)').should('be.visible');
        });
    });

});