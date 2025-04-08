describe('Testes de regressão - Funcionalidades principais', () => {
  beforeEach(() => {

  });

  context('Elo usuário', () => {
    it.only('CRUD Moradores', () => {
      cy.loginDependentesSJ();
      cy.visit('/moradores');

      //Criar Morador 
      cy.BotaoCriar();
      cy.Morador1();
      cy.SucessoVisivel();

      //Visualizar Morador
      cy.get('[data-cy="entityDetailsButton"]').click();
      cy.get(':nth-child(3) > span').should('be.visible');

      //Atualizar Morador
      cy.get('.btn-primary').click();
      
      //Deletar Morador 
    });
    it('CRUD Inscrição', () => {

    });
    it('Responder pêndencia', () => {

    });
  });

  context('Elo executivo avançado', () => {
    it('Sincronizar OM', () => {

    });
    it('Sincronizar imóveis', () => {

    });
    it('CRUD completo imóvel', () => {

    });
    it('Cadastrar pêndencia', () => {

    });
    it('Realizar ocupação', () => {

    });
    it('CRUD Lista de distribuição', () => {

    });
  })
});
