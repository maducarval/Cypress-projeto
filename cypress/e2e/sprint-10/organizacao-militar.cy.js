describe('Organização militar', function () {
    beforeEach(function () {
        cy.login();
        cy.visit('/organizacao-militar');
    });
    it('Botão de "Sincronizar Organizações Militares" está sincronizando', () => {
        cy.get('button > span').contains('Sincronizar Organizações Militares').click();
        cy.get('[jhisortby="id"]').contains('Código');
        cy.get('jhi-alert').should('be.visible');
    });
    it('Deve retornar exatamente 648 Organizações Militares', () => {
        cy.get('[ng-reflect-jhi-translate="global.item-count"]').contains('648');
    });
    it('Verifica se possui os 20 elos executivos na página 1', () => {
        cy.get('[jhisortby="eloExecutivo"]').click();
        cy.get('[jhisortby="eloExecutivo"]').click();
        let soma = 0;
        let om = 0;

        for (let i = 1; om < 20; i++) {
            om += 1;

            cy.get(`:nth-child(${om}) > :nth-child(4) > .btn`).each(($element) => {

                if ($element.text().trim() === 'SIM') {
                    soma += 1;
                }
            }).then(() => {

                cy.log(`A soma total é: ${soma}`);
            });
        }
        cy.then(() => {
            expect(soma).to.equal(20);
        });

    });
    it.only('Verifica se possui os 5 elos executivos na página 2', () => {

        cy.get('[jhisortby="eloExecutivo"] > .d-flex > span').click();
        cy.get('[jhisortby="eloExecutivo"] > .d-flex > span').click();
        cy.wait(1200);

        let soma = 0;
        let om = 0;

        cy.get(':nth-child(4) > .page-link').click();

        for (let i = 1; om < 5; i++) {
            om += 1;

            cy.get(':nth-child(3) > :nth-child(4) > .btn')
            cy.get(`tbody > :nth-child(${om}) > :nth-child(4)`).each(($element) => {
                cy.log(`Texto encontrado: ${$element.text()}`);

                if ($element.text().trim() === 'SIM') {
                    soma += 1;
                }
            }).then(() => {
                cy.log(`A soma total até agora é: ${soma}`);
            });
        }
        cy.then(() => {
            expect(soma).to.equal(5);
        });

    });
    it('Verifica se está trazendo as 14 Organizações Militares que não estão ativas', () => {
        cy.get('[jhisortby="ativo"] > .d-flex').click();

        let soma = 0;
        let om = 0;

        cy.get(':nth-child(4) > .page-link').click();

        for (let i = 1; om < 14; i++) {
            om += 1;

            cy.get(`tbody > :nth-child(${om}) > :nth-child(5)`).each(($element) => {
                cy.log(`Texto encontrado: ${$element.text()}`);

                if ($element.text() === 'NÃO') {
                    soma += 1;
                }
            }).then(() => {
                cy.log(`A soma total até agora é: ${soma}`);
            });
        }
        cy.then(() => {
            expect(soma).to.equal(14);
        });

    });
    it('Verifica se pode editar a Organização Militar', () => {
        cy.get(':nth-child(1) > :nth-child(4) > .btn').click();
        cy.get('.modal-body > p').contains('elo executivo?')
        cy.get('.modal-footer > .btn-danger').click();
        cy.get('.alert').should('be.visible')
        cy.get('tbody > :nth-child(1) > :nth-child(2)').contains('CLA');
        cy.get(':nth-child(1) > :nth-child(4) > .btn').should('have.class', 'btn-danger')
    });
});