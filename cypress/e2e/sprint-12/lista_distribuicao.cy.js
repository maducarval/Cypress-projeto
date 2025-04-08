describe('Lista de distribuição', () => {
    context('Elo executivo', () => {
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/lista-distribuicao');
        });
        it('Deve permitir a criação de uma lista de distribuição com todos os campos preenchidos corretamente', () => {
            cy.BotaoCriar()

            cy.get('[data-cy="data"]').clear().type('2025-04-13T12:30');
            cy.get('[data-cy="descricao"]').type('Essa é uma descrição de teste');
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('.ng-input > input').click();
            cy.contains('93').click();
            cy.get('.ng-input > input').click();
            cy.contains('94').click();

            cy.get('[data-cy="entityCreateSaveButton"]').click();
            cy.SucessoVisivel()
        });
        it('Deve aplicar máscara corretamente ao digitar no campo "Data e Hora"', () => {
            cy.BotaoCriar()

            cy.get('[data-cy="data"]').clear().type('2025-04-13T12:30');
            cy.get('[data-cy="data"]').should('have.value', '2025-04-13T12:30');
        });
        it('Não permitir criar Lista de Distribuição com data anterior a data atual', () => {
            cy.BotaoCriar()
            cy.get('[data-cy="data"]').clear().type('2022-01-11T12:30');
            cy.get('[data-cy="descricao"]').type('teste de data inferior a data atual');
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');

            cy.get('[data-cy="entityCreateSaveButton"]').should('be.disabled');
        });
        it('Deve permitir criar lista de distribuição e visualizar imóveis da categoria hierárquica correspondente', () => {
            cy.BotaoCriar()
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            var quantidade = 0;
            cy.get('.ng-input > input').click();

            for (let i = 93; i <= 101; i++) {
                cy.contains(`CASA - Rua Brejauveiras, ${i} - CAMPUS DO CTA`);
            }
        });
        it('Deve criar lista de distribuição com categoria hierárquica e verificar a exibição correta na tabela', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="entityTable"] > :nth-child(3)').should('have.text', 'Cabo/Taifeiro');
            cy.get('[data-cy="entityDetailsButton"]').click();
            cy.get('.row-md > :nth-child(8)').contains('Cabo/Taifeiro');
        });
        it('Deve permitir adicionar múltiplos imóveis à lista de distribuição', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('.ng-input > input').click();
            cy.contains('93').click();
            cy.get('.ng-input > input').click();
            cy.contains('94').click();
        });
        it('Deve permitir criar um evento de distribuição e visualizar todos os imóveis disponíveis', () => {
            cy.get('[data-cy="entityDetailsButton"]').click();

            cy.get('tbody > :nth-child(1) > :nth-child(5)').contains('93').should('be.visible');
            cy.get('tbody > :nth-child(2) > :nth-child(5)').contains('94').should('be.visible');
        });

        it('Não deve permitir salvar uma lista de distribuição sem adicionar imóveis', () => {
            cy.BotaoCriar()
            cy.get('[data-cy="descricao"]').type('Essa é uma descrição de teste');
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('[data-cy="entityCreateSaveButton"]').should('be.disabled');

        });

        it('Não deve permitir a adição de imóveis duplicados em uma mesma lista de distribuição', () => {
            cy.BotaoCriar()
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('.ng-input > input').click();
            cy.contains('93').click();

            cy.get('.ng-input > input').click();
            cy.contains('93').click();

            cy.get('.ng-value-container').contains('93');
        });
        it('Deve exibir mensagem de confirmação após salvar os registros com sucesso', () => {
            cy.BotaoCriar()

            cy.get('[data-cy="data"]').clear().type('2025-04-15T12:30');
            cy.get('[data-cy="descricao"]').type('Essa é uma descrição de teste teste teste');
            cy.get('[data-cy="categoria"]').select('CB_TAIFEIRO');
            cy.get('.ng-input > input').click();
            cy.contains('94').click();
            cy.get('.ng-input > input').click();
            cy.contains('95').click();

            cy.get('[data-cy="entityCreateSaveButton"]').click();
            cy.SucessoVisivel()
        });

        it('Deve permitir editar uma lista de distribuição e modificar a descrição', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
            cy.get('[data-cy="descricao"]').clear().type('Essa é uma descrição editada');
            cy.get('[data-cy="entityCreateSaveButton"]').click();
            cy.SucessoVisivel()
        });
        it('Deve permitir excluir uma lista de distribuição existente', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDeleteButton"]').click()
            cy.get('[data-cy="entityConfirmDeleteButton"]').click();
            cy.SucessoVisivel()
        });
    });
    context('Elo Executivo Avançado Outra prefeitura', () => {
        beforeEach(function () {
            cy.loginAvancadoBSB();
            cy.visit('lista-distribuicao', { failOnStatusCode: false });
        });
        it('Elo Executivo Avançado Outra prefeitura não acessar/visualizar lista de distribuição que não seja dela', () => {
            cy.get('#no-result > span').should('have.text', 'Nenhuma Lista de Distribuição encontrada');
        });
    });
    context('Elo usuário', () => {
        beforeEach(function () {
            cy.loginDependentesSJ()
            cy.visit('lista-distribuicao', { failOnStatusCode: false });
        });
        it('Elo usuário não acessar/visualizar lista de distribuição', () => {
            cy.get('pre').should('have.text', 'Você não tem autorização para acessar esta página.').should('be.visible');
        });
    });
});
