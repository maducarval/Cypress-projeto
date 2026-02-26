Cypress.Commands.add('login', (
    user = Cypress.env('USERNAME'),
    password = Cypress.env('PASSWORD'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );


        cy.get('[data-cy="login"]').click();

        cy.get('#username').type(user);
        cy.get('#password').type(password, { log: false });
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
    };

    const options = {
        cacheAcrossSpecs: true,
    }

    if (cacheSession) {
        cy.session(user, login, options)
    } else {
        login()
    }
});