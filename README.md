# Portfólio — Julian Caires

Página de portfólio pessoal feita com **React + Vite** e CSS puro.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/dados.js`: todos os textos do portfólio (nome, habilidades, projetos)
- `src/pages/`: as páginas (Inicio, PaginaProjetos, Contato, NaoEncontrada)
- `src/components/`: um componente por seção (Header, Apresentacao, SobreMim, Habilidades, Projetos, ProjetoCard, Footer)
- `src/index.css`: estilização da página

## Conceitos usados

- **Componentes**: cada seção da página é um componente
- **Props**: os dados saem do `App` e chegam nos componentes por props
- **useState**: abas de filtro nas Habilidades, botão "Ver detalhes" em cada projeto e formulário de contato
- **React Router**: rotas `/`, `/projetos`, `/contato` e página 404 para qualquer outro caminho
