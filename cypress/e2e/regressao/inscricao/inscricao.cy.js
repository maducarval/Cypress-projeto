
describe('Inscrição', function () {
    context('Elo Usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it.only('Realizar inscrição com dados corretos e salvar', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').type('123456789');
            cy.get('[data-cy="dataBoletimMovimentacao"]').type('10012003')
            cy.get('#omPrefeitura').type('pasj');
            cy.get('#ngb-typeahead-0-0').click();
            cy.get(':nth-child(2) > #omOrigem').type('pasj');
            cy.get('#ngb-typeahead-1-0 > ngb-highlight').click();
            cy.get('#omDestino').type('pasj');
            cy.get('ngb-highlight').click();
            cy.BotaoSalvar();
            cy.SucessoVisivel();
        });
        it('Campos de preenchimento obrigatório', () => {
            cy.BotaoCriar();
            cy.get('[data-cy="boletimMovimentacao"]').should('have.class', 'ng-invalid');
            cy.get('[data-cy="dataBoletimMovimentacao"]').should('have.class', 'ng-invalid');
            cy.get('#omPrefeitura').should('have.class', 'ng-invalid');
            cy.get('#omOrigem').should('have.class', 'ng-invalid');
            cy.get('#omDestino').should('have.class', 'ng-invalid');
        });
        it('Visualizar inscrição', () => {
            cy.get('[data-cy="entityDetailsButton"]').first().click();
            cy.get('[data-cy="id"]').should('be.visible');
            cy.get('[data-cy="statusInscricao"]').should('be.visible');
            cy.get('[data-cy="cpf"]').should('be.visible');
            cy.get('[data-cy="nome"]').should('be.visible');
            cy.get('[data-cy="nomeGuerra"]').should('be.visible');
            cy.get('[data-cy="saram"]').should('be.visible');
            cy.get('[data-cy="identidade"]').should('be.visible');
            cy.get('[data-cy="siglaPosto"]').should('be.visible');
            cy.get('[data-cy="quadro"]').should('be.visible');
            cy.get('[data-cy="especialidade"]').should('be.visible');
            cy.contains('label', 'Última Promoção').should('be.visible');
            cy.get('[data-cy="nomeConjuge"]').should('be.visible');
            cy.get('[data-cy="boletimMovimentacao"]').should('be.visible');
            // cy.get('[data-cy="dataBoletimMovimentacao"]').should('be.visible');
            cy.get('#omPrefeitura').should('be.visible');
            cy.get('#omOrigem').should('be.visible');
            cy.get('#omDestino').should('be.visible');
        });
        it('Excluir inscrição', () => {
            cy.get('[data-cy="entityDeleteButton"]').first().click()
            cy.get('[data-cy="entityConfirmDeleteButton"]').click()
            cy.SucessoVisivel();
        });
    });
});