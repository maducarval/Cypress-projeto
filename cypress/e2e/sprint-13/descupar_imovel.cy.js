describe('Desocupação de Imóvel', () => {
    context('Tabela imóveis', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
            // cy.ocuparImovel();
        });
        it('Clicar no botão "Desocupar Imóvel" na lista de imóveis ocupados', () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').contains('Desocupar').click();
            cy.get('jhi-ocupacao-desocupar > .btn').contains('Desocupar').click()
        });
    })
    context('Dentro do imóvel', () => {
        var numeroImovel = 1001;
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit(`/imovel/${numeroImovel}/ocupacao`);
        });
        it('Tentar salvar sem preencher a data de desocupação', () => {
            cy.get('jhi-ocupacao-desocupar > .btn').contains('Desocupar').click()
            cy.contains('button', 'Confirmar').should('be.disabled');
        });
        it('Preencher uma data inválida (ex.: data inferior à data de ocupação) e tentar salvar', () => {
            cy.get('jhi-ocupacao-desocupar > .btn').contains('Desocupar').click()
            cy.get('[data-cy="dataDesocupacao"]').clear().type('09012025');
            cy.get('.form-text').contains('Data de Desocupação deve ser posterior à Data de Ocupação.').should('be.visible')
        });
        it('Testar cancelar desocupar', () => {
            cy.get('jhi-ocupacao-desocupar > .btn').contains('Desocupar').click();
            cy.get('.modal-footer > .btn-secondary').click();
            cy.get('.modal-header').should('not.be.visible');
        });
        it('Preencher a data de desocupação válida e com dados válidos e salvar', () => {
            cy.get('jhi-ocupacao-desocupar > .btn').contains('Desocupar').click();
            cy.get('[data-cy="dataDesocupacao"]').clear().type('11012025');
            cy.get('[data-cy="DesocupacaoSaveButton"]').click();
            cy.contains('button', 'Ocupantes Anteriores').click();

            cy.get('tbody > :nth-child(1) > :nth-child(1)').contains('KENNETH').should('be.visible');
            cy.get('tbody > :nth-child(1) > :nth-child(4)').contains('11/01/2025').should('be.visible');
        });
    });
    context('Tabela imóveis', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
        });
        it('Testar se, após a desocupação, é possível encontrá-lo na lista de imóveis para ocupar', () => {
            cy.wait(500)
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').contains('Ocupar').should('be.visible')
        });
    });
    context('Usuário Básico', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
            cy.ocuparImovel();
        });
        it('Não pode desocupar imóvel', () => {
            cy.loginSemDependentesSJ();
            cy.visit('/imovel');
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').contains('Desocupar').click();
            cy.get('jhi-ocupacao-desocupar > .btn').click();
            cy.get('[data-cy="dataDesocupacao"]').clear().type('11012025');
            cy.get('[data-cy="DesocupacaoSaveButton"]').click();
            cy.get('.modal-footer > .btn-secondary').click();
            cy.get('.alert').contains('Você não tem autorização para essa ação.').should('be.visible')
        });
    });
});


