# E-commerce — Projeto de Desenvolvimento Web

Projeto acadêmico desenvolvido em equipe utilizando React, JavaScript e Vite, com foco na criação de uma plataforma de comércio eletrônico para uma loja de decoração e interiores.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS
- Git e GitHub
- ESLint

## 1. Como iniciar o projeto

Para executar o projeto em sua máquina, siga os passos abaixo.

**Pré-requisitos:**
- Node.js instalado.
- Git instalado.
- Visual Studio Code ou outro editor de código.

**Passo 1 — Clonar o repositório**

```bash
git clone LINK_DO_REPOSITORIO
```

**Passo 2 — Entrar na pasta do projeto**

```bash
cd ecommerce
```

**Passo 3 — Instalar as dependências**

```bash
npm install
```

**Passo 4 — Executar o projeto**

```bash
npm run dev
```

O Vite disponibilizará um endereço local para acessar a aplicação pelo navegador.

## 2. Organização das branches

O projeto utiliza o sistema de branches para organizar o desenvolvimento de cada integrante.

A branch principal é a `main`. Nela ficará a versão integrada e estável do projeto.

Cada integrante deverá desenvolver suas funcionalidades em uma branch própria.

### Divisão das branches

| Integrante | Branch | Responsabilidade |
|---|---|---|
| Pessoa 1 | funcionalidade/cabecalho | Cabeçalho e navegação |
| Pessoa 2 | funcionalidade/produtos | Produtos, filtros e galeria |
| Pessoa 3 | funcionalidade/contato | Formulário de contato |

## 3. Como criar sua branch

Depois de clonar o projeto, crie sua própria branch.

Exemplo:

```bash
git checkout -b funcionalidade/produtos
```

Para conferir em qual branch você está:

```bash
git branch
```

Cada integrante deverá utilizar somente sua própria branch durante o desenvolvimento.

## 4. Como enviar suas alterações

Após desenvolver uma funcionalidade, utilize os seguintes comandos:

**Adicionar alterações:**

```bash
git add .
```

**Criar um commit:**

```bash
git commit -m "Descrição da alteração"
```

**Enviar alterações para o GitHub:**

```bash
git push -u origin funcionalidade/produtos
```

Nas próximas atualizações, basta utilizar:

```bash
git push
```

## 5. Como atualizar seu projeto

Antes de começar uma nova etapa, atualize sua versão local com as alterações que já foram integradas à branch principal.

```bash
git checkout main
git pull origin main
```

Depois, volte para sua branch:

```bash
git checkout funcionalidade/produtos
```

Integre as atualizações da principal à sua branch:

```bash
git merge main
```

## 6. Como integrar funcionalidades à branch principal

A integração será realizada por meio de Pull Requests (PRs).

Procedimento:

1. Enviar sua branch para o GitHub.
2. Acessar o repositório.
3. Abrir a opção Pull Requests.
4. Criar um novo Pull Request.
5. Selecionar sua branch como origem e `main` como destino.
6. Solicitar a revisão de outro integrante.
7. Após a aprovação, integrar as alterações à `main`.

## 7. Regras de colaboração

- Não realizar commits diretamente na branch `main`.
- Cada integrante deve trabalhar em sua própria branch.
- Utilizar commits para registrar as alterações realizadas.
- Realizar a integração por meio de Pull Requests.
- Manter o projeto atualizado.
- Comunicar alterações importantes aos demais integrantes.
- Evitar modificar arquivos que estejam sendo desenvolvidos por outra pessoa sem combinar previamente.

## 8. Estrutura do projeto

A estrutura de pastas será organizada para facilitar a manutenção e o desenvolvimento:

```text
ecommerce/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

A estrutura poderá ser atualizada conforme a evolução do projeto.

---

**Projeto acadêmico — Desenvolvimento Web com React.**
