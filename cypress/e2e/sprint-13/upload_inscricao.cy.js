describe('Upload de Imagens Inscrição', function () {
    context('Elo usuário', () => {
        beforeEach(function () {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
        });

        it('Upload de Imagem Válida no EDITAR', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click()
            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa1.jpg');
            cy.get('.input-group > .btn').contains('Adicionar').click();
            cy.get('.col-md-12 > .table > tbody > tr > :nth-child(3)').should('be.visible')
        });

        it('Permitir upload anexo formato PNG, JPG, JPEG, PDF', () => {
            cy.get('[data-cy="entityEditButton"]').click()
            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa3.png');
            cy.get('.input-group > .btn').contains('Adicionar').click();
            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa1.jpg');
            cy.get('.input-group > .btn').contains('Adicionar').click();
            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa5.jpeg');
            cy.get('.input-group > .btn').contains('Adicionar').click();
            cy.get('#fileInput').selectFile('cypress/fixtures/inscricao/teste.pdf');
            cy.get('.input-group > .btn').contains('Adicionar').click();

            cy.get('.col-md-12 > .table > tbody > tr > :nth-child(3)').should('be.visible');
        });
        it('Não permitir upload anexo formato GIF, WEBP, AVIF, DOC', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa6.gif');
            cy.get(':nth-child(3) > .alert').contains('não permitido').should('be.visible');

            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa2.webp');
            cy.get(':nth-child(3) > .alert').contains('não permitido').should('be.visible');

            cy.get('#fileInput').selectFile('cypress/fixtures/imoveis/casa4.avif');
            cy.get(':nth-child(3) > .alert').contains('não permitido').should('be.visible');

            cy.get('#fileInput').selectFile('cypress/fixtures/inscricao/Lorem_Ipsum.docx');
            cy.get(':nth-child(3) > .alert').contains('não permitido').should('be.visible');

            cy.get('.col-md-12 > .table > tbody > tr > :nth-child(3)').should('be.visible');
        });
        it('Não permitir upload anexo com tamanho maior de 30MB', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('#fileInput').selectFile('cypress/fixtures/inscricao/rumaer.pdf');
            cy.get('.alert').contains('O tamanho total dos anexos excede o limite de 30MB.').should('be.visible');
        });
        it('Upload de Múltiplas arquivos', () => {
            cy.get('[data-cy="entityEditButton"]').click();
            cy.get('#fileInput')
                .selectFile(['cypress/fixtures/imoveis/casa3.png',
                    'cypress/fixtures/imoveis/casa1.jpg',
                    'cypress/fixtures/imoveis/casa5.jpeg']);
            cy.get('.col-md-12 > .table > tbody > tr > :nth-child(3)').should('be.visible');
        });
        it('Visualização de Arquivo Enviado', () => {
            cy.get('[data-cy="entityEditButton"]').click();
            cy.get(':nth-child(1) > :nth-child(3) > .btn-info').click()
            cy.get('.modal-body').should('be.visible');
        });

        it('Remoção de Arquivo Enviado', () => {
            cy.get('[data-cy="entityEditButton"]').click();
            cy.contains('button', 'Remover').click();
            cy.get('.modal-footer > .btn-danger').click();
            cy.get('.alert').contains('Anexo removido com sucesso!');
        });
    })
    context('Elo executivo avançado', () => {
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao');
        });
        it('Ver apenas os uploads realizados não permitir fazer upload', () => {
            cy.get('[data-cy="entityEditButton"]').click();
            cy.get('.img-thumbnail').should('be.visible');
        })
    })

});