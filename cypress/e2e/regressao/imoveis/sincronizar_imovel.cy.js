describe('Imóvel', function () {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('sincronizar imóveis e visualizar', () => {
        cy.get('.d-flex > .btn-info').contains('Sincronizar Imóveis').click();
        cy.get('jhi-item-count > div').contains('Mostrando 1 - 20 de ');
    });

});