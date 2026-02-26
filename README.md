# 🧪 Cypress Test Factory - Repositório de Testes Reutilizáveis

Este repositório contém um **modelo de arquitetura de testes automatizados em Cypress orientado à reutilização**, permitindo a criação de testes desacoplados da regra de negócio e reutilizáveis entre diferentes sistemas.

O objetivo é evitar:

* Hardcode de rotas
* Hardcode de seletores
* Repetição de fluxo de CRUD
* Testes acoplados a um único sistema
* Duplicação de código entre projetos

E permitir:

* Reutilização de fluxos de teste entre sistemas
* Parametrização por entidade
* Testes orientados a comportamento
* Escalabilidade de automação
* Padronização de validações

---

Os arquivos funcionam como **templates genéricos de testes**.

---

## ♻️ Custom Commands Reutilizáveis

Além dos templates de teste, este repositório utiliza **Custom Commands do Cypress** para desacoplar ações de UI da regra de negócio do teste.

Arquivo:

```
cypress/support/commands.js
```

Exemplo:

```
Cypress.Commands.add('BotaoCriar', () => {
  return cy.get('[data-cy="entityCreateButton"]');
});

```

Esses comandos permitem:

* Reutilização de ações comuns entre testes
* Redução de seletores hardcoded nos arquivos de teste
* Melhor legibilidade dos testes
* Facilidade de manutenção em mudanças de UI
* Integração direta com os Test Factories

Exemplo de uso em conjunto com Template:

```
cy.BotaoCriar();
cy.BotaoSalvar();
cy.SucessoVisivel();

```

> Recomenda-se que comandos representem **ações de negócio** (ex: BotaoCriar) ao invés de seletores diretos (ex: clickButton), promovendo maior independência entre testes e interface.

---

## 🧱 Test Factories Disponíveis

### ✅ 1. createEntityTest

Template genérico para criação de qualquer entidade:

* Usuário
* Cliente
* Produto
* Veículo
* Pedido
* etc

Permite testar:

* Criação
* Fluxo de formulário
* Mensagem de sucesso
* Quantidade de registros criados

---

### 🔐 2. routeAccessTest

Template de validação de acesso por perfil (RBAC):

Permite testar:

* Rotas permitidas
* Rotas restritas
* Perfis de acesso
* Resposta de autorização
* Visibilidade de conteúdo

Ideal para:

* Admin
* Usuário
* Perfil básico

---

### 🌐 3. apiEndpointTest

Template para validação de endpoints de API.

Permite testar:

* Status HTTP
* ID inexistente
* Tempo de resposta
* Health check

Utiliza variáveis de ambiente:

```
Cypress.env('API')
```

---

### 📎 4. fileUploadTest

Template para validação de upload de arquivos.

Permite testar:

* Upload válido
* Formatos inválidos
* Tamanho máximo
* Upload múltiplo
* Preview de arquivo
* Remoção de anexo

---

## ⚙️ Configuração do Cypress

O arquivo `cypress.config.js` centraliza as principais configurações globais da execução dos testes E2E.

Exemplo de configuração:

```
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1',
    env: {
      hideCredentials: true,
    },
    experimentalRunAllSpecs: true,
    screenshotOnRunFailure: false,
  },  
  fixturesFolder: false,
  video: true,
  screenshotsFolder: false,
  chromeWebSecurity: false
});
```

Principais responsabilidades:

* Definição da URL base da aplicação (`baseUrl`)
* Timeout padrão dos comandos (`defaultCommandTimeout`)
* Variáveis globais de ambiente
* Execução contínua de múltiplos specs
* Controle de geração de vídeo e screenshots
* Configurações de segurança do navegador

Essas definições garantem maior controle sobre o comportamento da suíte de testes em diferentes ambientes de execução.

---

## 🔐 Variáveis de Ambiente (cypress.env.json)

O arquivo `cypress.env.json` é utilizado para armazenar variáveis externas utilizadas durante a execução dos testes, evitando hardcode de dados sensíveis ou dependentes de ambiente.

Exemplo:

```
{
  "USERNAME": "admin",
  "PASSWORD": "admin",
}
```

Uso comum:

* Credenciais de acesso
* URLs de APIs
* Rotas de autenticação
* Parâmetros específicos de ambiente (dev, homolog, prod)

As variáveis podem ser acessadas nos testes através de:

```
Cypress.env('USERNAME')
Cypress.env('PASSWORD')
```

Essa abordagem permite que o mesmo conjunto de testes seja reutilizado em diferentes sistemas apenas alterando os valores de configuração.

---

Execute os testes:

```
npx cypress open
```

---

## 🎯 Benefícios

* Testes desacoplados
* Fácil manutenção
* Reutilização entre projetos
* Redução de código duplicado
* Escalabilidade
* Padronização de validações

---

## 🤝 Contribuição

Sinta-se à vontade para contribuir com novos templates:

* Update Test
* Delete Test
* Download Test
* RBAC Matrix
* Contract Test (POST/PUT)

---

## 📌 Observações

Este repositório foi estruturado para facilitar a criação de testes automatizados reutilizáveis em múltiplos sistemas, permitindo que novos projetos utilizem os mesmos fluxos de validação apenas alterando parâmetros de configuração.

---

**Happy Testing! 🚀**
