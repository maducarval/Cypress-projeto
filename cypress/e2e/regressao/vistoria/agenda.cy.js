describe('pendência e Resposta Inscrição', function () {
    context('Elo executivo', () => {
        beforeEach(() => {
            cy.loginAvancadoSJ();
            cy.visit('/vistoria-disponibilidade');
            cy.esperarCarregamento();
        });
        it('Criar um horario disponível', () => {
            cy.get('.fc-day-wed > .fc-daygrid-day-frame').eq(3).click();
            cy.get('#horaInicio').type('11:00');      
            cy.get('#descricao').type('ocupação');   
            cy.get('.btn-primary').click();
            cy.get('.ng-trigger').contains(' Horário adicionado com sucesso. ').should('be.visible')
        });
        it('Criar um horario duplicado', () => {
            cy.get('.fc-day-fri > .fc-daygrid-day-frame').eq(1).click();
            cy.get('#horaInicio').type('10:00');      
            cy.get('#descricao').type('ocupação');   
            cy.get('.btn-primary').click();
            cy.get('.ng-trigger').contains(' Horário adicionado com sucesso. ').should('be.visible')

            cy.get('.fc-day-fri > .fc-daygrid-day-frame').eq(1).click();
            cy.get('#horaInicio').type('10:00');      
            cy.get('#descricao').type('desocupação');   
            cy.get('.btn-primary').click();
            cy.get('[role="alert"]').should('be.visible')
        });
    });
});