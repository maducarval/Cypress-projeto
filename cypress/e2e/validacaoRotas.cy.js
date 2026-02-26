describe(`Validação de acesso de rotas - ${profileName}`, () => {

        beforeEach(() => {
            cy[loginCommand]();
            cy.esperarCarregamento();
        });

        if (restrictedRoutes.length) {

            it(`Não deve acessar rotas restritas`, () => {
                restrictedRoutes.forEach((route) => {
                    cy.visit(route);
                    cy[restrictedAssert]();
                });
            });

        }

        if (allowedRoutes.length) {

            it(`Deve acessar rotas permitidas`, () => {
                allowedRoutes.forEach((route) => {
                    cy.visit(route);
                    cy[allowedAssert]();
                });
            });

        }

    });