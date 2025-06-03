describe('Upload de Imagens Imóvel', function () {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('Upload de Imagem Válida no CRIAR', () => {
       
        cy.imovelTeste();
        cy.imovelTeste();
        cy.imovelComImagem();
    });
    it('Upload de Imagem Válida no EDITAR', () => {
        cy.get('[data-cy="entityEditButton"]').first().click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });

    it('Permitir upload imagem formato PNG, JPG, JPEG', () => {
        cy.get('[data-cy="entityEditButton"]').eq(1).click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa3.png');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa5.jpeg');
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });
    it('Não permitir upload imagem formato GIF, WEBP, AVIF', () => {
        cy.get('[data-cy="entityEditButton"]').eq(1).click()
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa6.gif');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa2.webp');
        cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa4.avif');

    });
    it('Upload de Múltiplas Imagens', () => {
        cy.get('[data-cy="entityEditButton"]').eq(2).click();
        cy.get('.upload-container > .input-group > .btn')
            .selectFile(['cypress/fixtures/imoveis/casa3.png', 
                        'cypress/fixtures/imoveis/casa1.jpg', 
                        'cypress/fixtures/imoveis/casa5.jpeg']);
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });
    it('Visualização de Arquivo Enviado', () => {
        cy.get('[data-cy="entityEditButton"]').eq(2).click();
        cy.get('.btn-primary').contains('Visualizar').first().click()
        cy.get('.custom-modal-image').should('be.visible');
    });

    it('Remoção de Arquivo Enviado', () => {
        cy.get('[data-cy="entityEditButton"]').eq(2).click();
        cy.contains('button', 'Remover').click();
        cy.get('.modal-actions > .btn-danger').click()
        cy.get('.alert').contains('Imagem removida com sucesso!');
    });
    it('Excluir imóvel com imagem', () =>{
        cy.get('[data-cy="entityDeleteButton"]').eq(1).click();
        cy.get('[data-cy="entityConfirmDeleteButton"]').click()
        cy.SucessoVisivel();
    })
});