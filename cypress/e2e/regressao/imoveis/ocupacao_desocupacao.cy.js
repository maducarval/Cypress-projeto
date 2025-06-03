describe('Gerenciamento de Ocupação/Desocupação e Histórico de ocupações dos Imóveis', () => {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel', { failOnStatusCode: false });
    });
    context('Busca e Ocupação de Servidor', () => {
        it.only('Deve buscar servidor cadastrado pelo CPF ou SARAM', () => {
            cy.get('[data-cy="entityOcupacaoButton"]').first().click();
            cy.get('#cpf_servidor').clear().type(Cypress.env('Kenneth'), { delay: 100 });
            cy.get('.col-md-4 > .input-group > .btn').click();
            cy.wait(500);
            cy.get('.perfil-valor').eq(1).should('be.visible');
            cy.get('.perfil-valor').eq(1).should('have.text', 'KENNETH WILLIAM CASTRO GOMES');
        });
        it('Deve buscar servidor não cadastrado e consultar API SIGPES', () => {
            cy.get('[data-cy="entityOcupacaoButton"]').first().click();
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










describe('Histórico de Ocupações e Desocupações de um Imóvel', function () {
    context('Elo Executivo Avançado', () => {
        beforeEach(function () {
            cy.loginAvancadoSJ();
            cy.visit('/imovel');
        });
        it('Dentro do visualizar cada imóvel ter o botão "Ver Histórico"', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
        });
        it('Possui as colunas Nome do Militar, CPF do Militar, Data de Início da Ocupação, Data de Desocupação', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.table-light > tr > :nth-child(1)').contains('Servidor').should('be.visible');
            cy.get('.table-light > tr > :nth-child(2)').contains('CPF').should('be.visible');
            cy.get('.table-light > tr > :nth-child(4)').contains('Data Ocupação').should('be.visible');
            cy.get('.table-light > tr > :nth-child(5)').contains('Data Desocupação').should('be.visible');
        });
        it('Exibir dados corretos no histórico de ocupações', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.ocupacaoAtual > :nth-child(1)').should('be.visible');
            cy.get(':nth-child(1) > .fw-bolder').contains('Servidor').should('be.visible')
        });
        it('Verificar exibição de múltiplas ocupações passadas', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('tbody > :nth-child(1) > :nth-child(1)').should('be.visible');
            cy.get('tbody > :nth-child(2) > :nth-child(1)').should('be.visible');
        });
        it('Verificar exibição de tabela vazia para imóvel sem ocupação registrada', () => {
            cy.get(':nth-child(2) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('.text-danger').contains('Não Existe Ocupante Atual').should('be.visible');
        })
    });
    context('Elo Usuário Básico', () => {
        beforeEach(function () {
            cy.loginSemDependentesSJ();
            cy.visit('/imovel');
        });
        it('Visualizar Histórico', () => {
            cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityDetailsButton"]').click();
            cy.get('#ngb-nav-1').contains('Histórico de Ocupações').should('be.visible').click();
            cy.get('tbody > :nth-child(1) > :nth-child(1)').should('be.visible');
            cy.get('tbody > :nth-child(2) > :nth-child(1)').should('be.visible');
        });
    });

});