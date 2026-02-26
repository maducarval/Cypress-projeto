export function apiEndpointTest({
    apiName,
    baseUrlEnv,
    endpoints = [],
    successStatus = 200,
    notFoundStatus = 404,
    maxResponseTime = 10000,
    invalidId = '/999999'
}) {

    describe(`Teste de API - ${apiName}`, () => {

        const baseUrl = Cypress.env(baseUrlEnv);

        endpoints.forEach((endpoint) => {

            it(`Deve retornar ${successStatus} em ${endpoint}`, () => {

                cy.request(`${baseUrl}${endpoint}`)
                .then((response) => {
                    expect(response.status).to.eq(successStatus);
                });

            });

            it(`Deve retornar ${notFoundStatus} para ID inexistente em ${endpoint}`, () => {

                cy.request({
                    url: `${baseUrl}${endpoint}${invalidId}`,
                    failOnStatusCode: false
                })
                .then((response) => {
                    expect(response.status).to.eq(notFoundStatus);
                });

            });

            it(`Deve responder ${endpoint} em menos de ${maxResponseTime}ms`, () => {

                cy.request(`${baseUrl}${endpoint}`)
                .then((response) => {
                    expect(response.duration)
                    .to.be.lessThan(maxResponseTime);
                });

            });

        });

    });

}