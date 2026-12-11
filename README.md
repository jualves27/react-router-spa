# Explore – Aplicação Multi-páginas

## Sobre o projeto

O Explore é uma aplicação web desenvolvida com React, utilizando React Router e Tailwind CSS. O projeto permite navegar entre diferentes páginas sem recarregar o navegador, proporcionando uma experiência de navegação mais fluida.

## Tecnologias utilizadas

- React
- JavaScript
- React Router DOM
- Tailwind CSS
- Vite

## Funcionalidades

- Página inicial (Home).
- Listagem de itens.
- Página de detalhes dos itens.
- Navegação entre páginas utilizando NavLink.
- Destaque automático da página ativa.
- Rotas dinâmicas utilizando useParams.
- Identificação de itens inexistentes.
- Layout compartilhado utilizando Outlet.
- Interface responsiva com Tailwind CSS.

## Rotas da aplicação

| Página | Rota |
|---|---|
| Home | `/` |
| Listagem | `/itens` |
| Detalhes | `/item/:id` |

## Como executar o projeto

1. Clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute `npm install` no terminal.
4. Execute `npm run dev`.
5. Abra o endereço apresentado pelo Vite no navegador.

## Reflexão: Roteamento tradicional HTML e SPA

No roteamento tradicional do HTML, cada página possui seu próprio arquivo `.html`. Quando o usuário navega entre páginas, o navegador precisa fazer uma nova requisição ao servidor e recarregar a página.

Já em uma SPA (Single Page Application), como uma aplicação desenvolvida com React Router, a navegação acontece sem recarregar completamente o navegador. O conteúdo é atualizado de acordo com a rota acessada.

Essa abordagem proporciona uma experiência mais fluida e permite organizar melhor a navegação entre diferentes páginas.

## Desenvolvido para atividade acadêmica

Projeto desenvolvido como prática de React Router, rotas dinâmicas e construção de aplicações SPA.
