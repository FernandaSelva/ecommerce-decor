
# LEFÉRIC — E-commerce de Decoração

Bem-vindo(a) ao repositório da **LEFÉRIC**, uma aplicação web de e-commerce desenvolvida como projeto acadêmico em grupo, com foco na comercialização de produtos de decoração, como cortinas, persianas e papéis de parede.

O projeto tem como objetivo proporcionar uma experiência de navegação simples, intuitiva e agradável, permitindo que os usuários conheçam os produtos, visualizem seus detalhes e solicitem orçamentos.

## Equipe
- Éric Peixoto
- Fernanda Selva
- Letícia Motta

## Sobre o projeto

A LEFÉRIC é uma loja virtual fictícia desenvolvida para colocar em prática conhecimentos de desenvolvimento web, construção de interfaces, organização de componentes e navegação entre páginas.

A aplicação foi construída com React e JavaScript, utilizando componentes reutilizáveis e gerenciamento de estado para implementar funcionalidades como o carrinho de compras.

## Funcionalidades

- Página inicial com apresentação da loja.
- Catálogo de produtos.
- Busca e filtros por categoria.
- Ordenação de produtos.
- Página individual de detalhes dos produtos.
- Seleção de quantidade.
- Carrinho de compras com atualização de quantidades.
- Cálculo de subtotal e valor total.
- Solicitação de orçamento pelo WhatsApp.
- Formulário de contato.
- Formulário de parceria.
- Página institucional sobre a empresa.
- Navegação entre páginas.

## Tecnologias utilizadas

- **HTML5:** estruturação das páginas.
- **CSS3:** estilização e responsividade.
- **JavaScript:** implementação das funcionalidades.
- **React:** construção da interface com componentes.
- **React Router DOM:** gerenciamento das rotas.
- **Context API:** gerenciamento global do carrinho.
- **Vite:** ambiente de desenvolvimento e build.
- **Lucide React:** biblioteca de ícones.
- **Git e GitHub:** versionamento e colaboração em equipe.

## Estrutura do projeto

```text
ecommerce/
├── public/
│   └── imagens/
├── src/
│   ├── assets/
│   │   ├── components/
│   │   └── fundo/
│   ├── components/
│   ├── context/
│   │   └── CarrinhoContext.jsx
│   ├── data/
│   │   └── produtos.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── sobre.jsx
│   │   ├── produtos.jsx
│   │   ├── DetalhesProduto.jsx
│   │   ├── Carrinho.jsx
│   │   ├── Contato.jsx
│   │   └── Parceria.jsx
│   ├── styles/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Git instalado.

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entre na pasta do projeto

```bash
cd ecommerce
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm run dev
```

Após iniciar o servidor, acesse o endereço disponibilizado pelo Vite no terminal.

## Desenvolvimento em equipe

O projeto foi desenvolvido colaborativamente por três integrantes, utilizando Git e GitHub para organização das tarefas, criação de branches e integração das funcionalidades.

A divisão do desenvolvimento contemplou diferentes áreas da aplicação, incluindo:

- Página inicial e estrutura de navegação.
- Catálogo e funcionalidades dos produtos.
- Formulários de contato e parceria.
- Carrinho de compras e integração entre páginas.

## Objetivo acadêmico

Este projeto foi desenvolvido com o propósito de consolidar conhecimentos em desenvolvimento Front-end, trabalho em equipe, versionamento de código e construção de aplicações web utilizando React.

---

**LEFÉRIC — Transformando ambientes em experiências.**
