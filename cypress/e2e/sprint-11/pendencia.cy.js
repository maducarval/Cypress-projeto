describe('Pendência', function () {
    var numeroInscricao = 2161;
    
    context('Elo Executivo Avançado', () => {
        beforeEach(() => {
            // cy.inscricaoComDependentes();
            cy.loginAvancadoSJ();
            cy.visit(`/inscricao/${numeroInscricao}/edit`);
            cy.esperarCarregamento();
        });
        it('Cancelar Informar Pendência', () => {
            cy.contains('button', 'Informar Pendência').click();
            cy.get('[data-cy="descricao"]').type('Número de Boletim incorreto, corrija por favor');
            cy.get('.modal-footer > .btn-secondary').click();
        });
        it('Criar Pendência com Dados inválidos', () => {
            cy.contains('button', 'Informar Pendência').click();
            cy.get('[data-cy="descricao"]').type('             ');
            cy.get('.modal-footer').click();
            cy.get('.btn-primary').should('be.disabled');
            cy.get('.form-text').contains('O campo é obrigatório.').should('be.visible');
        });
        it('Criar Pendência sem Descrição', () => {
            cy.contains('button', 'Informar Pendência').click();
            cy.get('[data-cy="descricao"]').should('have.class', 'ng-invalid')
            cy.get('.btn-primary').should('be.disabled');
        });
        it('Informar Pendência - Usuário com Permissão', () => {
            cy.contains('button', 'Informar Pendência').click();
            cy.get('[data-cy="descricao"]').type('Número de Boletim incorreto, corrija por favor');
            cy.get('.modal-footer > .btn-primary').click();
            cy.get('[data-cy="entityTable"] > :nth-child(1)').should('be.visible');
        });


    });
    context('Elo Usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.visit(`/inscricao/${numeroInscricao}/edit`);
        });

        it('Resposta pendência em branco', () => {
            cy.get('[data-cy="resolverPendenciaButton"]').click();
            cy.get('[data-cy="resolucao"]').type('          ');
            cy.get('.modal-footer').click();
            cy.get('.btn-primary').should('be.disabled');
            cy.get('.form-text').contains('O campo é obrigatório.').should('be.visible');
        });
        it('Cancelar Reposta pendência', () => {
            cy.get('[data-cy="resolverPendenciaButton"]').click()
            cy.get('[data-cy="resolucao"]').type('Número de Boletim corrigido');
            cy.get('.modal-footer > .btn-secondary').click();
        })
        it('Resposta pendência', () => {
            cy.get('[data-cy="boletimMovimentacao"]').type('987654321');
            cy.get('[data-cy="resolverPendenciaButton"]').click();
            cy.get('[data-cy="resolucao"]').type('Número de Boletim corrigido');
            cy.get('.modal-footer > .btn-primary').click();
            cy.get('[data-cy="resolucaoPendenciaButton"] > span').contains('Resolução').should('be.visible');
        });
    });
});