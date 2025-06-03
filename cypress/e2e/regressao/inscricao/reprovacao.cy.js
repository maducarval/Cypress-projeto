import { faker } from '@faker-js/faker';

describe('pendência e Resposta Inscrição', function () {
    context('Elo executivo', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it('Reprovar inscrição', () => {
            cy.get('[data-cy="entityEditButton"]').first().click();
            cy.get('[data-cy="entityReprovarButton"]').click();
            cy.get('form.ng-untouched > .mb-3 > .form-control').type(faker.random.words(4));
            cy.get('.btn-primary').contains('Reprovar').click();
        });
        it('Inscrição ir para o menu reprovada após adicionada reprova e não estar aparecendo em nenhuma outro menu', () => {
            cy.visit('/inscricao/status/REPROVADA');

            cy.get('[data-cy="entityTable"] > td > a')
                .first()
                .invoke('text')
                .then((id) => {

                    cy.contains(id).should('be.visible');

                    cy.visit('/inscricao/status/EM_ANALISE');
                    cy.get('jhi-inscricao').should('not.contain', id);
                    cy.visit('/inscricao/status/APROVADA');
                    cy.get('jhi-inscricao').should('not.contain', id);
                    cy.visit('/inscricao/status/PENDENTE');
                    cy.get('jhi-inscricao').should('not.contain', id);
                });
        });

    });

    context('Elo usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it('Visualizar status da inscrição como Reprovada', () => {
            cy.get('[data-cy="entityEditButton"]').first().click();
            cy.get('[data-cy="statusInscricao"]').should('have.value', 'REPROVADA')
        });

    });
});