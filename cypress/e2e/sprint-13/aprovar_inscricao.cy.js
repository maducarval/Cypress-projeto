describe('Aprovar Inscrição', () => {
    const inscricaoUnica = Cypress._.once(() => {
        cy.inscricaoComDependentes();
    });

    var NumeroIncricao = 2011;

    // context.only('Elo Usuário', () => {
    //     it.only('Criando inscrição', () => {
    //         inscricaoUnica();
    //     });
    // });
    context('Elo Executivo Avançado', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/inscricao/status/EM_ANALISE');
        });
        it('Aprovar inscrição com prioridade e lista selecionada', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('[data-cy="prioridadeInscricao"]').select('1')
            cy.get('[data-cy="tipoFila"]').select('Ambas')

            cy.get('[data-cy="entityCreateAprovarButton"]').should('be.enabled')
        });
        it('Não aprovar inscrição sem definir prioridade', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('[data-cy="tipoFila"]').select('Ambas')

            cy.get('[data-cy="entityCreateAprovarButton"]').should('be.disabled')
        });
        it('Aprovar inscrição sem selecionar uma fila', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('[data-cy="prioridadeInscricao"]').select('1')

            cy.get('[data-cy="entityCreateAprovarButton"]').should('be.disabled')
        });
        it('Aprovar inscrição e aparecer que a inscrição foi salva', () => {
            cy.get('[data-cy="entityEditButton"]').click()

            cy.get('[data-cy="prioridadeInscricao"]').select('1')
            cy.get('[data-cy="tipoFila"]').select('Ambas')

            cy.get('[data-cy="entityCreateAprovarButton"]').click();
            cy.get('jhi-alert').should('be.visible');
        });
        it('Aparecer na lista de inscrições aprovadas', () => {
            cy.visit('/inscricao/status/APROVADA');
            cy.get('[data-cy="entityTable"] > :nth-child(1) > a')
                .should('be.visible')
                .and('have.text', NumeroIncricao);
        });
        it('Na lista de aprovadas não permitir editar', () => {
            cy.visit('/inscricao/status/APROVADA');
            cy.get('[data-cy="entityTable"] > :nth-child(1) > a')
                .should('be.visible')
                .and('have.text', NumeroIncricao);

            cy.get('[data-cy="entityEditButton"]').should('be.disabled')
        })
    });
    context('Elo Executivo Avançado Outra prefeitura', () => {
        beforeEach(() => {
            cy.loginAvancadoBSB();
            cy.visit('/inscricao');
        });
        it('Não aparecer na lista de inscrições aprovadas', () => {
            cy.visit('/inscricao/status/APROVADA');
            cy.get('[data-cy="entityTable"] > :nth-child(1) > a')
                .should('not.be.visible')
                .and('not.have.text', NumeroIncricao);
        });
    });
});
