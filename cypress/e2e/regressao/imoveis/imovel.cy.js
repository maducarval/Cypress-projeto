describe('Imóvel', function () {
    beforeEach(function () {
        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('Criar um imóvel com todos os campos preenchidos corretamente.', () => {
        cy.imovelTeste();
        cy.SucessoVisivel();
    });
    it('Campos de preenchimento obrigatório', () => {
        cy.BotaoCriar()

        cy.get('[data-cy="tipoImovel"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="numeroQuartos"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="metragem"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="cep"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="endereco"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="numeroEndereco"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="bairro"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="cidade"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="estado"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="natureza"]').should('have.class', 'ng-invalid')
        cy.get('[data-cy="categoriaHierarquica"]').should('have.class', 'ng-invalid')
    });
    it('Editar um imóvel com dados válidos.', () => {
        cy.get('[data-cy="entityEditButton"]').first().click();
        cy.get('[data-cy="tipoImovel"]').select('Apartamento');
        cy.BotaoSalvar();
        cy.SucessoVisivel();
    });
    it('Marcar o imóvel como "Inativo" deverá aparecer Motivo da Inativação como campo obrigatório.', () => {
        cy.BotaoCriar()
        cy.get('.toggle-slider').click();
        cy.get('[data-cy="ativo"]').should('not.be.checked');
        cy.get('[data-cy="motivoInativacao"]').should('have.class', 'ng-invalid')
        cy.get('.form-text').contains('O campo é obrigatório.').should('be.visible')
    });
    it('Selecionar um tipo inválido.', () => {
        cy.BotaoCriar()

        //tipo imóvel
        cy.get('[data-cy="tipoImovel"]').select('');
        cy.get('[data-cy="tipoImovel"]').should('have.class', 'ng-invalid');
        cy.get('.inputs-form > :nth-child(1)').click();
        cy.get('.form-text').contains('O campo é obrigatório.');

        //n° de quartos
        cy.get('[data-cy="numeroQuartos"]').type('-50');
        cy.get('[data-cy="numeroQuartos"]').should('have.value', '-50');
        cy.get('[data-cy="numeroQuartos"]').should('have.class', 'ng-invalid');

        //metragem
        cy.get('[data-cy="metragem"]').type('-500');
        cy.get('[data-cy="metragem"]').should('have.class', 'ng-invalid');

        //cep
        cy.get('[data-cy="cep"]').type('123456');
        cy.get('[data-cy="cep"]').should('have.class', 'ng-invalid');

        //endereço
        cy.get('[data-cy="endereco"]').type(' ');
        cy.get('[data-cy="endereco"]').should('have.class', 'ng-invalid');

        //número
        cy.get('[data-cy="numeroEndereco"]').type(' ');
        cy.get('[data-cy="numeroEndereco"]').should('have.class', 'ng-invalid');

        //bairro
        cy.get('[data-cy="bairro"]').type(' ');
        cy.get('[data-cy="bairro"]').should('have.value', ' ');
        cy.get('[data-cy="bairro"]').should('have.class', 'ng-invalid');
        
        //cidade
        cy.get('[data-cy="cidade"]').type(' ');
        cy.get('[data-cy="cidade"]').should('have.value', ' ');
        cy.get('[data-cy="cidade"]').should('have.class', 'ng-invalid');

        //estado
        cy.get('[data-cy="estado"]').type(' ');
        cy.get('[data-cy="estado"]').should('have.value', ' ');
        cy.get('[data-cy="estado"]').should('have.class', 'ng-invalid');

        //natureza
        cy.get('[data-cy="natureza"]').select('');
        cy.get('[data-cy="natureza"]').should('have.class', 'ng-invalid');

        //categoria hierarquica
        cy.get('[data-cy="categoriaHierarquica"]').select('');
        cy.get('[data-cy="categoriaHierarquica"]').should('have.class', 'ng-invalid');
    });

    it(' Informar uma data de construção válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="dataConstrucao"]').type('04022025');
        cy.get('[data-cy="dataConstrucao"]').should('have.value', '04/02/2025');
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-valid');
    });
    it('Informar uma data futura ou inválida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="dataConstrucao"]').type('04022035');
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-invalid');
    });
    it('Visualizar imóvel', () => {
        cy.get('[data-cy="entityDetailsButton"]').first().click();
        cy.get('#ngb-nav-0').contains('Detalhes do Imóvel').should('be.visible')
        cy.get('.p-2').contains('Ativo').should('be.visible')
    })
    it('Excluir imóvel', () => {
        cy.get('[data-cy="entityDeleteButton"]').first().click();
        cy.get('[data-cy="entityConfirmDeleteButton"]').click();
        cy.SucessoVisivel();
    });
});