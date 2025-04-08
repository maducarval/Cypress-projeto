describe('Imóvel', function () {
    beforeEach(function () {

        cy.loginAvancadoSJ();
        cy.visit('/imovel');
    });
    it('Criar um imóvel com todos os campos preenchidos corretamente.', () => {
        cy.BotaoCriar()
        cy.imovelTeste();
        cy.get('[data-cy="entityCreateSaveButton"').click();
        cy.get('jhi-alert').should('be.visible');
    });
    it('Criar um imóvel com campos obrigatórios vazios.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="entityCreateSaveButton"').should('be.disabled');
    });
    it('Editar um imóvel com dados válidos.', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.get('[data-cy="tipoImovel"]').select('Apartamento');
        cy.get('[data-cy="entityCreateSaveButton"').click();
        cy.get('jhi-alert').should('be.visible');
    });
    it('Editar um imóvel com dados inválidos número de quartos -15', () => {
        cy.get(':nth-child(1) > .text-end > .btn-group > [data-cy="entityEditButton"]').click();
        cy.get('[data-cy="numeroQuartos"]').type('-15');
        cy.get('[data-cy="numeroQuartos"]').should('not.have.value', '-15');
    });
    it('Marcar o imóvel como "Ativo".', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="ativo"]').should('be.checked');
    });
    it('Marcar o imóvel como "Inativo".', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="ativo"]').click();
        cy.get('[data-cy="ativo"]').should('not.be.checked');
    });
    it('Informar um valor válido para "OM".', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="organizacaoMilitar"]').select('CLA');
        cy.get('[data-cy="organizacaoMilitar"]').contains('CLA');
    });
    it(' Informar um valor inválido para "OM"', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="organizacaoMilitar"]').select('');
        cy.get('[data-cy="organizacaoMilitar"]').should('have.class', 'ng-invalid');
        cy.get('.inputs-form > :nth-child(1)').click();
        cy.get('.form-text').contains('O campo é obrigatório.');
    });
    it('Selecionar um tipo de imóvel válido da lista.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="tipoImovel"]').select('Casa');
        cy.get('[data-cy="tipoImovel"]').contains('Casa');
    });
    it('Selecionar um tipo de imóvel inválido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="tipoImovel"]').select('');
        cy.get('[data-cy="tipoImovel"]').should('have.class', 'ng-invalid');
        cy.get('.inputs-form > :nth-child(1)').click();
        cy.get('.form-text').contains('O campo é obrigatório.');
    });

    it('Informar um número válido de quartos.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="numeroQuartos"]').type('5');
        cy.get('[data-cy="numeroQuartos"]').should('have.value', '5');
    });
    it('Informar um número inválido de quartos número negativo.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="numeroQuartos"]').type('-50');
        cy.get('[data-cy="numeroQuartos"]').should('have.value', '-50');
        cy.get('[data-cy="numeroQuartos"]').should('have.class', 'ng-invalid');
    });
    it('Informar uma metragem válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="metragem"]').type('500');
        cy.get('[data-cy="metragem"]').should('have.value', '500');
    });
    it('Informar uma metragem inválida valor negativo.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="metragem"]').type('-500');
        cy.get('[data-cy="metragem"]').should('have.class', 'ng-invalid');
    });
    it('Informar um CEP válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="cep"]').type('70375000')
        cy.get('[data-cy="cep"]').should('have.value', '70375000');
    });
    it('Informar um CEP inválido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="cep"]').type('123456');
        cy.get('[data-cy="cep"]').should('have.class', 'ng-invalid');
    });
    it('Informar um endereço válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="endereco"]').type('SQS 112 Blocos “B”');
        cy.get('[data-cy="endereco"]').should('have.value', 'SQS 112 Blocos “B”')
    });
    it('Deixar o endereço em branco (com um espaço) e tentar salvar.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="endereco"]').type(' ');
        cy.get('[data-cy="endereco"]').should('have.class', 'ng-invalid');
    });
    it(' Informar um número válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="numeroEndereco"]').type('12')
        cy.get('[data-cy="numeroEndereco"]').should('have.value', '12');
    });
    it('Deixar o número em branco e tentar salvar.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="numeroEndereco"]').type(' ')
        cy.get('[data-cy="numeroEndereco"]').should('have.class', 'ng-invalid');
    });
    it('Informar um complemento válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="complemento"]').type('Asa sul')
        cy.get('[data-cy="complemento"]').should('have.value', 'Asa sul');
        cy.get('[data-cy="complemento"]').should('have.class', 'ng-valid');
    });
    it('Deixar o complemento em branco', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="complemento"]').type(' ')
        cy.get('[data-cy="complemento"]').should('have.class', 'ng-valid');
    });
    it('Informar um bairro válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="bairro"]').type('Brasília');
        cy.get('[data-cy="bairro"]').should('have.value', 'Brasília');
        cy.get('[data-cy="bairro"]').should('have.class', 'ng-valid');
    });

    it('Deixar o bairro em branco e tentar salvar.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="bairro"]').type(' ');
        cy.get('[data-cy="bairro"]').should('have.value', ' ');
        cy.get('[data-cy="bairro"]').should('have.class', 'ng-invalid');
    });
    it('Informar uma cidade válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="cidade"]').type('Asa sul')
        cy.get('[data-cy="cidade"]').should('have.value', 'Asa sul');
        cy.get('[data-cy="cidade"]').should('have.class', 'ng-valid');
    });
    it('Deixar a cidade em branco e tentar salvar.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="cidade"]').type(' ');
        cy.get('[data-cy="cidade"]').should('have.value', ' ');
        cy.get('[data-cy="cidade"]').should('have.class', 'ng-invalid');
    });
    it('Informar um estado válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="estado"]').type('DF');
        cy.get('[data-cy="estado"]').should('have.value', 'DF');
        cy.get('[data-cy="estado"]').should('have.class', 'ng-valid');
    });
    it('Informar um estado inválido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="estado"]').type(' ');
        cy.get('[data-cy="estado"]').should('have.value', ' ');
        cy.get('[data-cy="estado"]').should('have.class', 'ng-invalid');
    });
    it(' Informar uma data de construção válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="dataConstrucao"]').type('04/02/2025');
        cy.get('[data-cy="dataConstrucao"]').should('have.value', '04/02/2025');
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-valid');
    });
    it('Informar uma data futura ou inválida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="dataConstrucao"]').type('04022035');
       
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-invalid');
    });
    it('Máscara na data de construção', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="dataConstrucao"]').type('04022025')
        cy.get('[data-cy="dataConstrucao"]').should('have.value', '04/02/2025');
        cy.get('[data-cy="dataConstrucao"]').should('have.class', 'ng-valid');
    });
    it('Selecionar uma natureza válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="natureza"]').select('Funcional');
        cy.get('[data-cy="natureza"]').contains('Funcional');
        cy.get('[data-cy="natureza"]').should('have.class', 'ng-valid');
    });
    it('Selecionar uma natureza inválida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="natureza"]').select('');
        cy.get('[data-cy="natureza"]').should('have.class', 'ng-invalid');
    });
    it.only('Selecionar uma categoria hierárquica válida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="categoriaHierarquica"]').select('SO_SGT');
        cy.get('[data-cy="categoriaHierarquica"]').contains('SO_SGT');
        cy.get('[data-cy="categoriaHierarquica"]').should('have.class', 'ng-valid');
    });
    it('Selecionar uma categoria hierárquica inválida.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="categoriaHierarquica"]').select('');
        cy.get('[data-cy="categoriaHierarquica"]').should('have.class', 'ng-invalid');
    });
    it('Selecionar um status de ocupação válido.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="statusOcupacaoPNR"]').select('Termo Permissão Ocupação')
        cy.get('[data-cy="statusOcupacaoPNR"]').contains('Termo Permissão Ocupação');
        cy.get('[data-cy="statusOcupacaoPNR"]').should('have.class', 'ng-valid');
    });
    it('Selecionar um status de ocupação em branco (não obrigatório).', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="statusOcupacaoPNR"]').select('')
        cy.get('[data-cy="statusOcupacaoPNR"]').should('have.class', 'ng-valid');
    });
    it('Informar observações válidas.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="observacoes"]').type('Isso é apenas um texto para testar');
        cy.get('[data-cy="observacoes"]').should('have.value', 'Isso é apenas um texto para testar');
        cy.get('[data-cy="observacoes"]').should('have.class', 'ng-valid');
    });
    it('Deixar as observações (não obrigatório) em branco e tentar salvar.', () => {
        cy.BotaoCriar()
        cy.get('[data-cy="observacoes"]').type(' ');
        cy.get('[data-cy="observacoes"]').should('have.value', ' ');
        cy.get('[data-cy="observacoes"]').should('have.class', 'ng-valid');
    });

    it.only('Excluir imóvel', () => {
        cy.get(':nth-child(2) > .text-end > .btn-group > [data-cy="entityDeleteButton"]').click();
        cy.get('[data-cy="entityConfirmDeleteButton"]').click();
        cy.get('jhi-alert').should('be.visible')
    });
});