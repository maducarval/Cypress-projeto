
describe('Inscrição', function () {
    context('Elo Usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it('Realizar inscrição com dados corretos e tentar salvar', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').type('123456789');
            cy.get('#omPrefeitura').type('pabr');
            cy.get('#ngb-typeahead-0-0').click();
            cy.get(':nth-child(2) > #omOrigem').type('pabr');
            cy.get('#ngb-typeahead-1-0 > ngb-highlight').click();
            cy.get(':nth-child(3) > #omOrigem').type('pabr');
            cy.get('ngb-highlight').click();
            cy.BotaoSalvar()
        });
        it('Realizar inscrição com campos obrigatórios em branco e tentar salvar', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="entityCreateSaveButton"]').should('be.disabled');
        });
        it('Verificar se o sistema carrega automaticamente as informações do usuário', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="cpf"]').should('have.value', Cypress.env('Campos'))
        });
        it('Verificar se os dados do Servidor são carregados automaticamente', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="cpf"]').should('have.value', Cypress.env('Campos'))
        });
        it('Verificar se os dependentes do usuário são carregados corretamente na inscrição', () => {
            cy.BotaoCriar();
            cy.get('tbody > :nth-child(2) > :nth-child(1)').contains('59893880807')

            cy.get('tbody > :nth-child(2) > :nth-child(2)').contains('NICOLAS BRAGA CAMPOS')
        });
        it('Salvar todas as informações e exibir mensagem de sucesso', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').type('123456789')
            cy.get('#omPrefeitura').type('pasj')
            cy.get('#ngb-typeahead-0-0').click()
            cy.get(':nth-child(2) > #omOrigem').type('pasj');
            cy.get('#ngb-typeahead-1-0 > ngb-highlight').click()
            cy.get(':nth-child(3) > #omOrigem').type('pasj');
            cy.get('ngb-highlight').click();
            cy.BotaoSalvar();
            cy.SucessoVisivel();
        });
        it('Validar existência de dependente ou cônjuge antes da inscrição', () => {
            cy.BotaoCriar();
            cy.get('tbody > :nth-child(1) > :nth-child(1)').should('be.visible')
        });
        it('Verificar edição da inscrição', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
            cy.get('[data-cy="boletimMovimentacao"]').should('be.disabled');
        });
        it('Exigir seleção obrigatória de uma Prefeitura', () => {
            cy.BotaoCriar();
            cy.get('#omPrefeitura').should('have.class', 'ng-invalid');
        });
        it('Carregar automaticamente os dados do Servidor', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="cpf"]').should('have.value', Cypress.env('Campos'));
            cy.get('[data-cy="nome"]').should('have.value', 'MATHEUS CAMPOS DA SILVA');
        });
        it('Exibir campos carregados apenas para consulta', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="cpf"]').should('be.disabled');
        });
        // it('Verificar se o campo "Boletim de Movimentação" preenchido em branco', () => {
        //     cy.BotaoCriar();
        //     cy.get('[data-cy="boletimMovimentacao"]').type('    ');
        //     cy.get('[data-cy="boletimMovimentacao"]').should('be.disabled');
        // });
        it('Verificar se o campo "Boletim de Movimentação" preenchido obrigatório', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').should('have.class', 'ng-invalid');
        });
        it('Validar que o preenchimento do Boletim de Desligamento é opcional', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimDesligamento"]').should('have.class', 'ng-valid');
        });
        it('Verificar se há um campo para selecionar a Organização Militar de Origem', () => {
            cy.BotaoCriar();
            cy.get(':nth-child(2) > #omOrigem').should('be.visible');
        });
        it('Verificar se há um campo para selecionar a Organização Militar de Destino', () => {
            cy.BotaoCriar();
            cy.get(':nth-child(3) > #omOrigem').should('be.visible');
        });
        it('Botão de visualizar inscrição funcionando corretamente', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('.row-md > :nth-child(2)').should('be.visible');
        });
        it('Verificar exclusão da inscrição', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDeleteButton"]').click();
            cy.get('[data-cy="entityConfirmDeleteButton"]').click();
            cy.SucessoVisivel();
        });
    });
    context('Elo Executivo Avançado', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it('Impedir inscrição para servidor sem dependentes', () => {
            cy.BotaoCriar();
        });
        it('Exibir mensagem se usuário não possuir dependentes', () => {
            cy.BotaoCriar();
            cy.get('.alert').contains('Este usuário não possui dependentes.');
        });
    });
});