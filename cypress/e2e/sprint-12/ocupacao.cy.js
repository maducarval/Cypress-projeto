describe('Gerenciamento de Ocupação de Imóveis', () => {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel', { failOnStatusCode: false });
    });
    context('Busca e Cadastro de Servidor', () => {
        it('Deve buscar servidor cadastrado pelo CPF ou SARAM', () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('#cpf_servidor').clear().type(Cypress.env('Kenneth'), { delay: 100 });
            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.wait(500);
            cy.get(':nth-child(2) > .perfil-valor').should('be.visible');
            cy.get(':nth-child(2) > .perfil-valor').should('have.text', 'KENNETH WILLIAM CASTRO GOMES');
        });
        it('Deve buscar servidor não cadastrado e consultar API SIGPES', () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('#cpf_servidor')
                .clear()
                .type('12345678940', { delay: 100 })
                .invoke('val')
                .should('eq', '12345678940');
            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.get('.alert').should('be.visible');
        });
    });
    context('Seleção e Configuração da Ocupação', () => {
        it('Deve selecionar imóvel e carregar suas informações', () => {
            cy.get('tbody > :nth-child(1) > :nth-child(10)').should('have.text', '91');
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('p').should('contain', '91');
        });
    });
    context('TEP', () => {
        it("Ocupação completa por TEP", () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('#cpf_servidor').clear().type(Cypress.env('Kenneth'), { delay: 100, force: true });

            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.wait(500);
            cy.get(':nth-child(2) > .perfil-valor').should('be.visible');
            cy.get(':nth-child(2) > .perfil-valor').should('have.text', 'KENNETH WILLIAM CASTRO GOMES');

            cy.get('[data-cy="situacaoOcupacao"]').select('TEP');
            cy.get('[data-cy="dataOcupacao"]').type('11/03/2025');

            cy.get('[data-cy="motivoTepContrato"]').select('AUTORIZADO_ORGAO_COORDENACAO');
            cy.get('[data-cy="dataAutorizacao"]').type('11/03/2025');
            cy.get('[data-cy="dataVencimento"]').type('11/03/2025');
            cy.get('[data-cy="descricaoAutorizacao"]').type('Motivo por que eu quis');

            cy.get('[data-cy="entityCreateSaveButton"]').click();

            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').should('have.class', 'btn-danger');
        });
    });
    context('TPO', () => {
        it("Ocupação completa por TPO por edição de um TEP", () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();

            cy.get('[data-cy="situacaoOcupacao"]').select('TPO');
            cy.get('[data-cy="dataOcupacao"]').type('11/03/2025');
            cy.get('[data-cy="entityCreateSaveButton"]').click();

            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').should('have.class', 'btn-danger');
        });
    });
    context('Contrato de Locação', () => {
        it("Ocupação completa por Contrato de Locação", () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();

            cy.get('[data-cy="situacaoOcupacao"]').select('CONTRATO_LOCACAO');
            cy.get('[data-cy="dataOcupacao"]').type('11/03/2025');

            cy.get('[data-cy="motivoTepContrato"]').select('MILITAR_OUTRA_FORCA');
            cy.get('[data-cy="dataAutorizacao"]').type('11/03/2025');
            cy.get('[data-cy="dataVencimento"]').type('11/03/2025');
            cy.get('[data-cy="descricaoAutorizacao"]').type('Motivo por contrato de locacao');

            cy.get('[data-cy="entityCreateSaveButton"]').click();

            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').should('have.class', 'btn-danger');
        });
    });
    context('Validações', () => {
        it('Deve validar preenchimento correto das datas, nenhuma data pode ser inferior à de autorização', () => {
            cy.get(':nth-child(2) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('[data-cy="situacaoOcupacao"]').select('TEP');

            cy.get('[data-cy="dataAutorizacao"]').type('13/03/2025');
            cy.get('[data-cy="dataOcupacao"]').type('11/03/2025');
            cy.get(':nth-child(2) > :nth-child(3) > .form-text').should('have.text', 'A data de autorização deve ser inferior ou igual à data de ocupação.');
            cy.get('[data-cy="dataVencimento"]').type('11/03/2025');
            cy.get(':nth-child(3) > :nth-child(3) > .form-text').should('have.text', 'A data de vencimento deve ser posterior à data de autorização');
        });
        it('Deve validar CPF com menos de 11 dígitos', () => {
            cy.get(':nth-child(3) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('#cpf_servidor').clear().type('1234567893');
            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.get('.invalid-feedback').contains('CPF deve conter 11 dígitos ou SARAM deve conter 7 dígitos');
        });
    });

    context('Persistência e Consulta de Dados', () => {
        it('Deve salvar ocupação com todas as informações válidas', () => {
            cy.get(':nth-child(1) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('[data-cy="situacaoOcupacao"]').should('have.value', 'CONTRATO_LOCACAO');
            cy.get('[data-cy="dataOcupacao"]').should('have.value', '11/03/2025');

            cy.get('[data-cy="motivoTepContrato"]').should('have.value', 'MILITAR_OUTRA_FORCA');
            cy.get('[data-cy="descricaoAutorizacao"]').should('have.value', 'Motivo por contrato de locacao');
        });

        it('Deve consultar registros de ocupação salvos', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click()
            cy.get('.bg-danger').contains('Sim').should('be.visible')
        });
    });
    context('Mensagens e Regras de Negócio', () => {
        it('Deve exibir erro ao tentar salvar ocupação sem preencher campos obrigatórios', () => {
            cy.get(':nth-child(3) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('[data-cy="entityCreateSaveButton"]').should('be.disabled');
        });
        it('Deve exibir erro ao tentar ocupar um imovel com um servidor que já está ocupando', () => {
            cy.get(':nth-child(2) > :nth-child(15) > [data-cy="entityOcupacaoButton"]').click();
            cy.get('#cpf_servidor').clear().type(Cypress.env('Kenneth'), { delay: 100, force: true });
            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.get('.alert', { delay: 12000 }).contains('Servidor já ocupa Imóvel');
        });
    });
});