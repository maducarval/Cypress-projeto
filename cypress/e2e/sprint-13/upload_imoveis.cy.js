describe('Upload de Imagens Imóvel', function () {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('Upload de Imagem Válida no CRIAR', () => {
        cy.BotaoCriar();
        cy.imovelTeste();
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
        cy.get('[data-cy="entityCreateSaveButton"]').should('be.enabled');
    });
    it('Upload de Imagem Válida no EDITAR', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });

    it('Permitir upload imagem formato PNG, JPG, JPEG', () => {
        cy.get(':nth-child(2) > .text-end > .btn-group > [data-cy="entityEditButton"]').click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa3.png');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa5.jpeg');
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });
    it('Não permitir upload imagem formato GIF, WEBP, AVIF', () => {
        cy.get(':nth-child(2) > .text-end > .btn-group > [data-cy="entityEditButton"]').click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa6.gif');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa2.webp');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa4.avif');

    });
    it('Upload de Múltiplas Imagens', () => {
        cy.get(':nth-child(3) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.get('.upload-container > .input-group > .btn')
            .selectFile(['cypress/fixtures/imoveis/casa3.png', 
                        'cypress/fixtures/imoveis/casa1.jpg', 
                        'cypress/fixtures/imoveis/casa5.jpeg']);
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });
    it('Visualização de Arquivo Enviado', () => {
        cy.get(':nth-child(3) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.get(':nth-child(1) > :nth-child(3) > .btn-primary').click()
        cy.get('.custom-modal-image').should('be.visible');
    });

    it('Remoção de Arquivo Enviado', () => {
        cy.get(':nth-child(3) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.contains('button', 'Remover').click();
        cy.get('.modal-actions > .btn-danger').click()
        cy.get('.alert').contains('Imagem removida com sucesso!');
        cy.get('.alert-info').contains('Nenhuma imagem encontrada para este imóvel').should('be.visible')

    });
});