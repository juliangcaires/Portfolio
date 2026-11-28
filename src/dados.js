// Todas as informações do portfólio ficam aqui.
// Assim os componentes só cuidam de MOSTRAR os dados.

export const perfil = {
  nome: 'Julian Ghantous Caires',
  titulo: 'Estudante de Sistemas de Informação',
  descricao: 'Gosto de transformar ideias em sistemas que resolvem problemas do dia a dia.',
  foto: '/foto.jpg',
  github: 'https://github.com/juliangcaires',
  email: 'juliangcaires@gmail.com',
}

export const habilidades = [
  { nome: 'HTML', categoria: 'Front-end' },
  { nome: 'CSS', categoria: 'Front-end' },
  { nome: 'JavaScript', categoria: 'Front-end' },
  { nome: 'React', categoria: 'Front-end' },
  { nome: 'Node.js', categoria: 'Back-end' },
  { nome: 'Express', categoria: 'Back-end' },
  { nome: 'Python', categoria: 'Back-end' },
  { nome: 'FastAPI', categoria: 'Back-end' },
  { nome: 'Git e GitHub', categoria: 'Ferramentas' },
  { nome: 'SQL', categoria: 'Ferramentas' },
]

export const sobreMim = {
  interesses: 'Desenvolvimento web, automação de tarefas e APIs.',
  objetivos: 'Me aprimorar cada vez mais nas tecnologias com que trabalho e continuar trabalhando na área.',
}

export const projetos = [
  {
    titulo: 'HQ Collection',
    resumo: 'App para catalogar minha coleção de quadrinhos e mangás.',
    detalhes:
      'Controle de séries, volumes, tags e lista de desejos, com busca automática de capa e login por usuário. Funciona como app no celular (PWA).',
    tecnologias: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    link: 'https://github.com/juliangcaires/hq-colection',
  },
  {
    titulo: 'ComicVerse',
    resumo: 'Loja e wiki de quadrinhos.',
    detalhes:
      'Catálogo com as APIs da Marvel e ComicVine, carrinho, favoritos, login com JWT e um comparador de preços entre lojas.',
    tecnologias: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite'],
    link: 'https://github.com/juliangcaires/ComicVerse',
  },
  {
    titulo: 'MovieMatch',
    resumo: 'Recomendador de filmes pelo humor do usuário.',
    detalhes:
      'O usuário responde um questionário rápido e recebe 3 sugestões de filmes, com trailer e onde assistir, usando a API do TMDb.',
    tecnologias: ['Node.js', 'Express', 'Axios', 'API TMDb'],
    link: 'https://github.com/juliangcaires/MovieMatch',
  },
  {
    titulo: "Bora Bill's Bar",
    resumo: 'Site de um bar feito com Django.',
    detalhes:
      'Projeto web com cardápio, cadastro de clientes e painel administrativo do Django.',
    tecnologias: ['Python', 'Django', 'SQLite'],
    link: 'https://github.com/juliangcaires/bora_bills_bar',
  },
  {
    titulo: 'Projeto Spotify',
    resumo: 'Clone de interface de player de música.',
    detalhes:
      'Front-end em React com várias páginas usando React Router e um back-end em Express servindo os dados.',
    tecnologias: ['React', 'React Router', 'Express', 'MongoDB'],
    link: 'https://github.com/juliangcaires/projeto-spotify',
  },
  {
    titulo: 'Lojinha dos Testes',
    resumo: 'Controle simples de produtos.',
    detalhes:
      'Página para cadastrar, listar e editar produtos, feita só com HTML, CSS e JavaScript.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/juliangcaires/lojinha_dos_testes',
  },
]
