describe('Manter lista de distribuição: Modificar lista', function () {
    var ImovelAtivo = 90;
    var Imoveldesocupado = 91;
    
    var Imovelocupado = 92;
    var ImovelDesativado = 93;

    context('Elo Executivo Avançado', () => {
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/lista-distribuicao');
        });
        it('Exibir apenas imóveis com status "ativo" e desocupados', () =>{
            cy.BotaoCriar();
            cy.get('[data-cy="descricao"]').clear().type('teste teste')
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('.ng-input > input').click();
            cy.contains(ImovelAtivo).click();

            cy.get('.ng-input > input').click();
            cy.contains(Imoveldesocupado).click();

            cy.get('.ng-value-container').contains(ImovelAtivo).should('be.visible');
            cy.get('.ng-value-container').contains(Imoveldesocupado).should('be.visible');
            cy.get('[data-cy="entityCreateSaveButton"]').should('be.enabled');
        });
        it('Ocultar imóveis com status diferente de "ativo”', () =>{
            cy.BotaoCriar();
            cy.get('.ng-input > input').click();
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.contains(ImovelDesativado).should('not.exist');
        });
        it('Ocultar imóveis ocupados', () =>{
            cy.BotaoCriar();
            cy.get('.ng-input > input').click();
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.contains(Imovelocupado).should('not.exist');
        });
    });
})