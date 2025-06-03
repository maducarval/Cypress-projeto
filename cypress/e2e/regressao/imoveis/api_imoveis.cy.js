describe('Teste de API imóveis', () => {
    const baseUrl = Cypress.env('APImoveis');
    const endpoints = [
        'babv',
        'bacg',
        'bafl',
        'bafz',
        'bapv',
        'basc',
        'basm',
        'basv',
        'cla',
        'epcar',
        'paaf',
        'paan',
        'pabe',
        'paco',
        'pact',
        'pagl',
        'pagw',
        'pals',
        'pamn',
        'pant',
        'parf',
        'pasp',
        'pays',
        'pabr',
        'pasj'
    ];

    endpoints.forEach((endpoint) => {
        it(`Verifica se ${endpoint} retorna status 200`, () => {
            cy.request(`${baseUrl}${endpoint}`).then((response) => {
                expect(response.status).to.eq(200);
            });
        });
        it(`Verifica resposta para um ID inexistente em ${endpoint}`, () => {
            cy.request({
                url: `${baseUrl}${endpoint}/9a999`,
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.eq(404);
            });
        });
        it(`Verifica tempo de resposta de ${endpoint}`, () => {
            cy.request(`${baseUrl}${endpoint}`).then((response) => {
                expect(response.duration).to.be.lessThan(10000);
            });
        });

    });
});
