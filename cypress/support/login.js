Cypress.Commands.add('loginAvancadoSJ', (
    user = Cypress.env('Cividatti'),
    password = Cypress.env('PASSWORD1'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );

        cy.get('[data-cy="accountMenu"]').click();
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
Cypress.Commands.add('loginDependentesSJ', (
    user = Cypress.env('Campos'),
    password = Cypress.env('PASSWORD1'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );

        cy.get('[data-cy="accountMenu"]').click();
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
Cypress.Commands.add('loginSemDependentesSJ', (
    user = Cypress.env('Zaccaro'),
    password = Cypress.env('PASSWORD1'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );

        cy.get('[data-cy="accountMenu"]').click();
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
Cypress.Commands.add('loginDependentesBSB', (
    user =  Cypress.env('Braian'),
    password = Cypress.env('PASSWORD1'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/');

        cy.get('[data-cy="accountMenu"]').click();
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
Cypress.Commands.add('loginAvancadoBSB', (
    user = Cypress.env('CPF'),
    password = Cypress.env('PASSWORD1'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );

        cy.get('[data-cy="accountMenu"]').click();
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
Cypress.Commands.add('login', (
    user = Cypress.env('USERNAME'),
    password = Cypress.env('PASSWORD'),
    { cacheSession = true } = {},
) => {
    const login = () => {
        cy.visit('http://localhost:8080/'  );

        cy.get('[data-cy="accountMenu"]').click();
        cy.get('[data-cy="login"]').click();

        cy.get('#username').type(user);
        cy.get('#password').type(password, { log: false });
        cy.get('#kc-login').invoke('removeAttr', 'target').click();
    };
    // const validate = () => {
    //     cy.visit('/')
    //     cy.location('pathname', { timeout: 1000 })
    //       .should('not.eq', '/users/sign_in')
    //   }
    const options = {
        cacheAcrossSpecs: true,
    }

    if (cacheSession) {
        cy.session(user, login, options)
    } else {
        login()
    }
});