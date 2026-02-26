describe(`Criação de ${entityName}`, () => {

        beforeEach(() => {
            cy[loginCommand]();
            cy.visit(route);
        });

        it(`Deve criar ${quantity} ${entityName}(s) com sucesso`, () => {

            for (let i = 1; i <= quantity; i++) {
                cy[createButton]().click();
                cy[fillForm](i);
                cy[successAssert]();
            }

        });
    });