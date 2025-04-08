describe('Ajuste inscrição', () => {
    var NumeroIncricao = 2161;
    var NumeroIncricaoBSB = 2163;

    context('Elo Usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.visit('/inscricao');
        });
        it('Deve visualizar apenas suas próprias inscrições', () => {
            cy.get('[data-cy="entityTable"] > :nth-child(1)').should('be.visible');
        });
    });
    context('Elo usuário não dono da inscrição', () => {
        beforeEach(() => {
            cy.loginDependentesBSB();
            cy.visit('/inscricao');
        });
        it('Não deve visualizar inscrições de outros usuários', () => {
            cy.get('tbody > :nth-child(1) > :nth-child(1) > a').should('not.have.text', NumeroIncricao);
        });
    })
    context('Elo Executivo Avançado', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao');
        });
        it('Visibilidade da inscrição para Elo executivo Avançado.', () => {
            cy.get('[data-cy="entityTable"] a')
                .contains(NumeroIncricao)
                .should('have.text', NumeroIncricao);
        });
        it('Não deve visualizar inscrições de outras prefeituras', () => {
            cy.get('[data-cy="entityTable"] a').should('not.have.text', NumeroIncricaoBSB);
        });
        it('Deve conseguir validar inscrições de sua prefeitura', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
            cy.get('[data-cy="entityCreateButton"]').should('be.visible');
            cy.get('[data-cy="entityCreateButton"] > span').contains('Informar Pendência');
        });
    });
    context('Elo Executivo Avançado Outra prefeitura', () => {
        beforeEach(() => {
            cy.loginAvancadoBSB();
            cy.visit('/inscricao');
        });
        it('Deve visualizar inscrições da sua prefeitura', () => {
            cy.get('tbody > :nth-child(1) > :nth-child(1), tbody > :nth-child(2) > :nth-child(1)')
                .should('contain.text', NumeroIncricaoBSB);
        });

        it('Não deve visualizar inscrições de outras prefeituras', () => {
            cy.get('tbody > :nth-child(1) > :nth-child(1), tbody > :nth-child(2) > :nth-child(1)')
                .should('not.contain.text', NumeroIncricao);
        });

        it('Deve conseguir validar inscrições', () => {
            cy.get(`a[href="/inscricao/${NumeroIncricaoBSB}/view"]`)
                .closest('[data-cy="entityTable"]')
                .find('[data-cy="entityEditButton"]').click();

            cy.get('.card-header').should('be.visible');
        });
    });
});
