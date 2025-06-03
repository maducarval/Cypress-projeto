import { faker } from '@faker-js/faker';

describe('pendência e Resposta Inscrição', function () {
    before(() =>{
        cy.inscricaoComDependentes();
    })
    context('Elo executivo', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao');
            cy.esperarCarregamento();
        });
        it('Cadastrar pendência', () => {
           
            cy.get('[data-cy="entityEditButton"]').first().click();
            cy.contains('button', 'Informar Pendência').click();
            cy.get('[data-cy="descricao"]').type(faker.random.words(4));
            cy.contains('button', 'Salvar').click();
            cy.SucessoVisivel();
        });
        it('Inscrição ir para o menu pendência após adicionada pendência e não estar aparecendo em nenhuma outro menu', () => {
            cy.visit('/inscricao/status/PENDENTE');
        
            // Captura o id da primeira inscrição na página de pendência
            cy.get('[data-cy="entityTable"] > td > a')
                .first()
                .invoke('text')
                .then((id) => {
                    // Verifica se o id está visível na rota PENDENTE
                    cy.contains(id).should('be.visible');
        
                    cy.visit('/inscricao/status/EM_ANALISE');
                    cy.get('jhi-inscricao').should('not.contain', id);
                    cy.visit('/inscricao/status/APROVADA');
                    cy.get('jhi-inscricao').should('not.contain', id);
                    cy.visit('/inscricao/status/REPROVADA');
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
        it('Resposta pendência', () => {
            cy.get('[data-cy="entityEditButton"]').first().click();
            cy.get('[data-cy="resolverPendenciaButton"]').click();
            cy.get('[data-cy="resolucao"]').type(faker.random.words(4));
            cy.get('.modal-footer > .btn-primary').click();
        });
        it('Visualizar histórico de pendências e resoluções', () => {
            cy.get('[data-cy="entityEditButton"]').first().click();
            cy.get('[data-cy="resolucaoPendenciaButton"]').should('be.visible').click();
            cy.get('.modal-header').should('be.visible')
        })
    });
});