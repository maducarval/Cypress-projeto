describe('Imóvel', function () {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('Criar um imóvel com todos os campos preenchidos corretamente.', () => {
        cy.imovelTeste();
        cy.SucessoVisivel();
    });


});