describe('Validação de rotas', () => {
    const imovel = 1001;
    const recadastramento = 1951;
    const convocacao = 2151;

    const rotasEloUsuario = [
        '/organizacao-militar',
        '/imovel/new',
        `/imovel/${imovel}/edit`,
        `/imovel/${imovel}/view`,
        '/imovel/inativos',
        `/imovel/${imovel}/ocupacao`,
        '/recadastramento-anual',
        '/recadastramento-anual/new',
        `/recadastramento-anual/${recadastramento}/edit`,
        `/recadastramento-anual/${recadastramento}/view`,
        '/vistoria-disponibilidade',
        '/convocacao',
        '/convocacao/new',
        `/convocacao/${convocacao}/edit`,
        '/convocacao/view',
        `/convocacao/${convocacao}/distribuicao`,
    ];

    const rotasOutraPrefeitura = [
        `/imovel/${imovel}/view`,
        `/imovel/${imovel}/ocupacao`,
        `/recadastramento-anual/${recadastramento}/edit`,
        `/recadastramento-anual/${recadastramento}/view`,
        `/convocacao/${convocacao}/edit`,
        `/convocacao/${convocacao}/distribuicao`,
    ];

    const rotasBasicoPrefeituraNegadas = [
        `/recadastramento-anual/${recadastramento}/edit`,
        `/recadastramento-anual/new`,

    ];

    const rotasBasicoPrefeituraPermitidas = [
        '/imovel',
        '/imovel/inativos',
        '/convocacao',
        '/inscricao/status/EM_ANALISE',
        '/inscricao/status/PENDENTE',
        '/inscricao/status/APROVADA',
        '/inscricao/status/REPROVADA',
        '/recadastramento-anual',
        '/vistoria',
    ];

    const verificarPaginaDeErro = () => {
        cy.get('h1').contains('Página de erro!');
    };

    const verificarSemResultados = () => {
        cy.get('#no-result').should('be.visible');
    };

    const verificarCurrentSearch = () => {
        cy.get('#currentSearch').should('be.visible');
    };

    context('Elo usuário', () => {
        beforeEach(() => {
            cy.loginDependentesSJ();
            cy.esperarCarregamento();
        });

        it('Deve exibir erro de autorização ao acessar rotas restritas', () => {
            rotasEloUsuario.forEach((rota) => {
                cy.visit(rota);
                verificarPaginaDeErro();
            });
        });

        it('Deve poder ver páginas com resultados', () => {
            const rotas = [
                '/inscricao',
                '/historico-vistorias',
                '/requerimento-tep',
            ];
            rotas.forEach((rota) => {
                cy.visit(rota);
                verificarCurrentSearch();
            });
        });
    });
    context('Outra prefeitura', () => {
        beforeEach(() => {
            cy.loginAvancadoBSB();
            cy.esperarCarregamento();
        });

        it('Deve exibir erro de sem resultados ao acessar rotas restritas', () => {
            rotasOutraPrefeitura.forEach((rota) => {
                cy.visit(rota);
                verificarCurrentSearch();
            });
        });
    });

    context('Elo usuário Básico PASJ', () => {
        beforeEach(() => {
            cy.loginBasicoSJ();
            cy.esperarCarregamento();
        });

        it('Não deve poder acessar rotas restritas', () => {
            rotasBasicoPrefeituraNegadas.forEach((rota) => {
                cy.visit(rota);
                verificarPaginaDeErro();
            });
        });

        it('Deve poder acessar rotas permitidas', () => {
            rotasBasicoPrefeituraPermitidas.forEach((rota) => {
                cy.visit(rota);
                verificarCurrentSearch();
            });
        });
    });
});
