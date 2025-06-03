import { faker } from '@faker-js/faker';

Cypress.Commands.add('imovelOFGeneral1', () => {
    cy.get('#field_endereco').type('imovelOFGeneralteste');
    cy.get('#field_cep').type('54123-678');
    cy.get('#field_numero_endereco').type('100');
    cy.get('[data-cy="bairro"]').type('Alameda');
    cy.get('#field_cidade').type('São Paulo');
    cy.get('[data-cy="estado"]').type('SP');
    cy.get('[data-cy="matriculaRGI"]').type('98765321');
    cy.get('#field_numeroPortariaclassificacao').type('4568');
    cy.get('#field_bca').type('001');
    cy.get('#field_natureza').type('Residencial');
    cy.get('#field_numeroQuartos').type('3');
    cy.get('#field_metragem').type('795');
    cy.get('[data-cy="dataConstrucao"]').type('2023-05-15');
    cy.get('#field_categoria').select('Of. General');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Apartamento');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});
Cypress.Commands.add('imovelOFGeneral', () => {
    cy.get('[ng-reflect-router-link="/,imovel"]').click();
    cy.get('[data-cy="entityCreateButton"]').click();

    cy.get('#field_endereco').type('imovelOFGeneral');
    cy.get('#field_cep').type('12345-678');
    cy.get('#field_numero_endereco').type('100');
    cy.get('[data-cy="bairro"]').type('Jardim Primavera');
    cy.get('#field_cidade').type('São Paulo');
    cy.get('[data-cy="estado"]').type('SP');
    cy.get('[data-cy="matriculaRGI"]').type('987654321');
    cy.get('#field_numeroPortariaclassificacao').type('45678');
    cy.get('#field_bca').type('001');
    cy.get('#field_natureza').type('Residencial');
    cy.get('#field_numeroQuartos').type('3');
    cy.get('#field_metragem').type('75');
    cy.get('[data-cy="dataConstrucao"]').type('2010-05-15');
    cy.get('#field_categoria').select('Of. General');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Casa');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});

Cypress.Commands.add('imovelOFSuperior', () => {
    cy.get('[ng-reflect-router-link="/,imovel"]').click();
    cy.get('[data-cy="entityCreateButton"]').click();

    cy.get('#field_endereco').type('imovelOFSuperior');
    cy.get('#field_cep').type('01010-010');
    cy.get('#field_numero_endereco').type('2000');
    cy.get('[data-cy="bairro"]').type('Bela Vista');
    cy.get('#field_cidade').type('São Paulo');
    cy.get('[data-cy="estado"]').type('SP');
    cy.get('[data-cy="matriculaRGI"]').type('123456789');
    cy.get('#field_numeroPortariaclassificacao').type('78910');
    cy.get('#field_bca').type('002');
    cy.get('#field_natureza').type('Comercial');
    cy.get('#field_numeroQuartos').type('5');
    cy.get('#field_metragem').type('120');
    cy.get('[data-cy="dataConstrucao"]').type('2015-10-10');
    cy.get('#field_categoria').select('Of. Superior');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Casa');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});
Cypress.Commands.add('imovelOFSubalterno', () => {
    cy.get('[ng-reflect-router-link="/,imovel"]').click();
    cy.get('[data-cy="entityCreateButton"]').click();

    cy.get('#field_endereco').type('imovelOFSubalterno');
    cy.get('#field_cep').type('02020-020');
    cy.get('#field_numero_endereco').type('350');
    cy.get('[data-cy="bairro"]').type('Centro');
    cy.get('#field_cidade').type('Rio de Janeiro');
    cy.get('[data-cy="estado"]').type('RJ'); 
    cy.get('[data-cy="matriculaRGI"]').type('234567891');
    cy.get('#field_numeroPortariaclassificacao').type('45612');
    cy.get('#field_bca').type('003');
    cy.get('#field_natureza').type('Industrial');
    cy.get('#field_numeroQuartos').type('4');
    cy.get('#field_metragem').type('95');
    cy.get('[data-cy="dataConstrucao"]').type('2012-06-20');
    cy.get('#field_categoria').select('Of. Intermediário/Subalterno');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Casa');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});

Cypress.Commands.add('imovelSargentoeSO', () => {
    cy.get('[ng-reflect-router-link="/,imovel"]').click();
    cy.get('[data-cy="entityCreateButton"]').click();

    cy.get('#field_endereco').type('imovelSargentoeSO');
    cy.get('#field_cep').type('03030-030');
    cy.get('#field_numero_endereco').type('80');
    cy.get('[data-cy="bairro"]').type('Centro Histórico');
    cy.get('#field_cidade').type('Recife');
    cy.get('[data-cy="estado"]').type('PE');
    cy.get('[data-cy="matriculaRGI"]').type('345678912');
    cy.get('#field_numeroPortariaclassificacao').type('78965');
    cy.get('#field_bca').type('004');
    cy.get('#field_natureza').type('Comercial');
    cy.get('#field_numeroQuartos').type('2');
    cy.get('#field_metragem').type('50');
    cy.get('[data-cy="dataConstrucao"]').type('2000-01-01');
    cy.get('#field_categoria').select('Suboficial/Sargento');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Casa');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});
Cypress.Commands.add('imovelCaboTaifeiro', () => {
    cy.get('[ng-reflect-router-link="/,imovel"]').click();
    cy.get('[data-cy="entityCreateButton"]').click();

    cy.get('#field_endereco').type('imovelCaboTaifeiro');
    cy.get('#field_cep').type('04040-040');
    cy.get('#field_numero_endereco').type('900');
    cy.get('[data-cy="bairro"]').type('Boa Viagem');
    cy.get('#field_cidade').type('Fortaleza');
    cy.get('[data-cy="estado"]').type('CE');
    cy.get('[data-cy="matriculaRGI"]').type('456789123');
    cy.get('#field_numeroPortariaclassificacao').type('89123');
    cy.get('#field_bca').type('005');
    cy.get('#field_natureza').type('Residencial');
    cy.get('#field_numeroQuartos').type('1');
    cy.get('#field_metragem').type('30');
    cy.get('[data-cy="dataConstrucao"]').type('1998-09-09');
    cy.get('#field_categoria').select('Cabo/Taifeiro');
    cy.get('[data-cy="organizacaoMilitar"]').select('CCA-BR');
    cy.get('#field_tipoImovel').select('Casa');
    cy.get('[data-cy="natureza"]').select('FUNCIONAL');
    cy.get('[data-cy="statusOcupacaoPNR"]').select('CONTRATO_LOCACAO')
    cy.get('[data-cy="entityCreateSaveButton"]').click();
});

Cypress.Commands.add('imovelTeste', () => {
    cy.BotaoCriar();
    cy.get('[data-cy="tipoImovel"]').select('Casa');
    cy.get('[data-cy="numeroQuartos"]').type('2');
    cy.get('[data-cy="metragem"]').type('50');
    cy.get('[data-cy="cep"]').type('70375000')
    cy.get('[data-cy="endereco"]').type(faker.random.words(3));
    cy.get('[data-cy="numeroEndereco"]').type('12');
    cy.get('[data-cy="complemento"]').type(faker.random.words(4));
    cy.get('[data-cy="bairro"]').type(faker.random.words(1));
    cy.get('[data-cy="cidade"]').type(faker.random.words(1));
    cy.get('[data-cy="estado"]').type(faker.random.words(1));
    cy.get('[data-cy="dataConstrucao"]').type('20022025');
    cy.get('[data-cy="natureza"]').select('Funcional');
    cy.get('[data-cy="categoriaHierarquica"]').select('SO_SGT');
    cy.get('[data-cy="observacoes"]').type(faker.random.words(4));
    cy.BotaoSalvar()
});

Cypress.Commands.add('imovelComImagem', () => {
    cy.BotaoCriar();
    cy.get('[data-cy="tipoImovel"]').select('Casa');
    cy.get('[data-cy="numeroQuartos"]').type('2');
    cy.get('[data-cy="metragem"]').type('50');
    cy.get('[data-cy="cep"]').type('70375000')
    cy.get('[data-cy="endereco"]').type(faker.random.words(3));
    cy.get('[data-cy="numeroEndereco"]').type('12');
    cy.get('[data-cy="complemento"]').type(faker.random.words(4));
    cy.get('[data-cy="bairro"]').type(faker.random.words(1));
    cy.get('[data-cy="cidade"]').type(faker.random.words(1));
    cy.get('[data-cy="estado"]').type(faker.random.words(1));
    cy.get('[data-cy="dataConstrucao"]').type('20022025');
    cy.get('[data-cy="natureza"]').select('Funcional');
    cy.get('[data-cy="categoriaHierarquica"]').select('SO_SGT');
    cy.get('[data-cy="observacoes"]').type(faker.random.words(4));
    cy.get('.upload-container > .input-group > .btn').selectFile('cypress/fixtures/imoveis/casa1.jpg');
    cy.BotaoSalvar()
});