export const WHATSAPP_NUMBER = '5521979035423'
export const WHATSAPP_DISPLAY = '(21) 97903-5423'
export const EMAIL = 'contato@amathyzin.com.br'
export const DEFAULT_WHATSAPP_MESSAGE = 'Olá, Matheus! Vi seu portfólio e quero conversar sobre um projeto.'

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const PROJECT_TYPES = [
  'Site ou loja',
  'Painel de gestão',
  'Aplicativo',
  'Automação ou bot',
  'Ainda não sei',
] as const

export type ProjectType = (typeof PROJECT_TYPES)[number]

export const navLinks = [
  { href: '#servicos', label: 'O que eu faço' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Como funciona' },
  { href: '#contato', label: 'Contato' },
]

export type Shot = { label: string; src: string; alt: string }
export type TechnicalInfo = { summary: string; tech: string[]; codeUrl?: string }

export type FeaturedProject = {
  title: string
  kind: string
  description: string
  points: string[]
  url: string
  displayUrl: string
  shots: Shot[]
  /** Telas em pé: galeria do celular. A primeira também aparece ao lado da janela no computador. */
  mobileShots: Shot[]
  technical: TechnicalInfo
}

/** Projeto principal da seção. As imagens ficam em /images/cases/bilha, uma por cor. */
export const spotlight = {
  title: 'Bilha, uma página para vender um produto',
  kind: 'Página de vendas, marca fictícia',
  description:
    'Inventei uma garrafa térmica para mostrar como apresento um produto. Criei a marca, os textos, as imagens e a página: a garrafa gira com o dedo, muda de cor e vai para a sacola.',
  points: [
    'Produto, preço e botão de compra já na primeira tela',
    'Imagens do produto feitas em 3D, sem ensaio de fotos',
    'Desenhada primeiro para o celular',
  ],
  url: 'https://bilha.vercel.app',
  displayUrl: 'bilha.vercel.app',
  colors: [
    { id: 'goiaba', name: 'Goiaba', light: '#ffd3d6', ink: '#5e0d26', body: '#e23d53', cap: '#7a1232' },
    { id: 'manga', name: 'Manga', light: '#ffdc85', ink: '#642004', body: '#ffa917', cap: '#d2420c' },
    { id: 'folha', name: 'Folha', light: '#d2ebae', ink: '#0d3d29', body: '#23744f', cap: '#c4e052' },
    { id: 'ceu', name: 'Céu', light: '#cbddff', ink: '#13286e', body: '#5b97fb', cap: '#17358f' },
  ],
  shots: {
    desktop: { label: 'Início', src: '/images/cases/bilha/computador-goiaba.webp', alt: 'Página de vendas da garrafa Bilha, com preço e botão de compra' },
    mobile: { label: 'Início', src: '/images/cases/bilha/celular-goiaba.webp', alt: 'Página de vendas da garrafa Bilha no celular' },
  },
  technical: {
    summary: 'HTML, CSS e JavaScript sem framework. Garrafa em tempo real com Three.js e imagens geradas por path tracing.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'WebGL', 'Vercel'],
  } as TechnicalInfo,
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'aMathyzin',
    kind: 'Plataforma de produtos digitais',
    description:
      'Uma plataforma própria para vender produtos digitais e publicar conteúdo. O visitante assiste aos vídeos do YouTube, lê o blog, baixa programas e compra os planos Premium no mesmo lugar.',
    points: [
      'Páginas de venda com planos e pagamento por Pix ou cartão',
      'Vídeos do YouTube, blog e downloads reunidos em um só site',
      'Mais de 1 milhão de downloads',
    ],
    url: 'https://www.amathyzin.com.br',
    displayUrl: 'amathyzin.com.br',
    shots: [
      { label: 'Página de vendas', src: '/images/cases/amathyzin-premium.webp', alt: 'Página de vendas do aplicativo APT, com preço, avaliação e botão de compra' },
      { label: 'Planos', src: '/images/cases/amathyzin-planos.webp', alt: 'Comparação entre os planos anual e mensal, com botão para o pagamento' },
      { label: 'Pagamento', src: '/images/cases/amathyzin-checkout.webp', alt: 'Tela de pagamento com a escolha do plano' },
      { label: 'Aplicativo vendido', src: '/images/cases/amathyzin-painel.webp', alt: 'Apresentação do painel do aplicativo antes da compra' },
      { label: 'Vídeos e blog', src: '/images/cases/amathyzin-tutoriais.webp', alt: 'Lista de artigos do blog e de vídeos do YouTube' },
      { label: 'Início', src: '/images/cases/amathyzin-home.webp', alt: 'Página inicial do aMathyzin' },
    ],
    mobileShots: [
      { label: 'Página de vendas', src: '/images/cases/amathyzin-premium-celular.webp', alt: 'Página de vendas do aMathyzin no celular' },
      { label: 'Planos', src: '/images/cases/amathyzin-planos-celular.webp', alt: 'Planos anual e mensal, com preço e botão para o pagamento' },
      { label: 'Pagamento', src: '/images/cases/amathyzin-checkout-celular.webp', alt: 'Resumo do pedido com total e pagamento por cartão ou Pix' },
      { label: 'Aplicativo vendido', src: '/images/cases/amathyzin-painel-celular.webp', alt: 'Apresentação do painel do aplicativo antes da compra' },
      { label: 'Vídeos', src: '/images/cases/amathyzin-tutoriais-celular.webp', alt: 'Lista de vídeos do YouTube dentro do site' },
      { label: 'Início', src: '/images/cases/amathyzin-home-celular.webp', alt: 'Página inicial do aMathyzin no celular' },
    ],
    technical: {
      summary: 'Frontend em Next.js 15 e backend em PHP com API REST, integração com Stripe e elementos 3D com Three.js.',
      tech: ['Next.js 15', 'React', 'TypeScript', 'PHP', 'Three.js', 'Stripe'],
    },
  },
  {
    title: 'VarejoCode',
    kind: 'Site de empresa',
    description:
      'O site da VarejoCode, minha marca de desenvolvimento sob demanda. Ele explica os serviços a partir do problema do cliente e leva a conversa direto para o WhatsApp.',
    points: [
      'Serviços apresentados por situação, não por tecnologia',
      'Pedido de orçamento pelo WhatsApp em um clique',
      'Visual próprio, adaptado para o celular',
    ],
    url: 'https://www.varejocode.com.br',
    displayUrl: 'varejocode.com.br',
    shots: [
      { label: 'Início', src: '/images/cases/varejocode-home.webp', alt: 'Página inicial da VarejoCode, com botão de orçamento pelo WhatsApp' },
      { label: 'Soluções', src: '/images/cases/varejocode-solucoes.webp', alt: 'Seção que apresenta as soluções da VarejoCode' },
    ],
    mobileShots: [
      { label: 'Início', src: '/images/cases/varejocode-home-celular.webp', alt: 'Site da VarejoCode no celular' },
      { label: 'Soluções', src: '/images/cases/varejocode-solucoes-celular.webp', alt: 'Seção de soluções da VarejoCode no celular' },
      { label: 'Projeto em destaque', src: '/images/cases/varejocode-projeto-celular.webp', alt: 'Apresentação do projeto aMathyzin no site da VarejoCode' },
    ],
    technical: {
      summary: 'Site institucional em Next.js com animações em Framer Motion.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      codeUrl: 'https://github.com/aMathyzinn/VarejoCode',
    },
  },
]

export const otherProjects = [
  {
    title: 'Minimal Optimizer',
    kind: 'Programa para Windows',
    description: 'Deixa o computador mais leve: libera memória e ajusta o sistema para jogos em poucos cliques.',
    src: '/images/cases/minimal-optimizer.webp',
    alt: 'Tela do Minimal Optimizer com o uso de processador, memória e disco',
    url: 'https://www.amathyzin.com.br/pt-BR/downloads/minimal-optimizer/',
    technical: {
      summary: 'Cerca de 5 MB e código aberto. Limpeza de RAM, Game Boost e gerenciamento de serviços.',
      tech: ['C#', '.NET 8.0', 'WPF'],
      codeUrl: 'https://github.com/aMathyzinn/Minimal-Optimizer-2',
    },
  },
  {
    title: 'OrganicCord',
    kind: 'Programa para Windows',
    description: 'Uma versão mais leve do Discord, que permite usar várias contas e cuida da privacidade.',
    src: '/images/cases/organiccord.webp',
    alt: 'Telas do OrganicCord com canais, conversas e lista de amigos',
    url: 'https://www.amathyzin.com.br/pt-BR/downloads/organiccord---discord-client/',
    technical: {
      summary: 'Cliente nativo multi-conta, alternativa ao cliente oficial baseado em Electron.',
      tech: ['Tauri 2.0', 'Rust', 'React 18', 'TypeScript'],
      codeUrl: 'https://github.com/aMathyzinn/OrganicCord',
    },
  },
]

// Citações literais dos clientes: `strong` é só o trecho que recebe destaque visual.
export const testimonials = [
  {
    before: 'A VarejoCode salvou meu projeto final. ',
    strong: 'Em 10 min tinha orçamento e o app veio completamente funcional',
    after: ': tarefas, calendário e responsivo. Código super organizado e design moderno. Resultado profissional e preço justo, recomendo de olhos fechados!',
    author: '@helena_ggplus',
    project: 'Study Hobby, aplicativo de estudos',
    image: '/images/projects/StudyHobby.webp',
    viaVarejoCode: true,
  },
  {
    before: 'Man, nao esperava que ia ficar tão bom! ',
    strong: 'Painel admin completo em 2 dias, agora gerencio todos os usuários do meu app super fácil.',
    after: ' Design ficou profissional demais e o preço foi muito justo. Valeu muito a pena! ⭐⭐⭐⭐⭐',
    author: '@01duu',
    project: 'YZHY, painel de gerenciamento de usuários',
    image: '/images/projects/yzhy.webp',
    viaVarejoCode: false,
  },
  {
    before: 'Eu não sei muito como explicar, mas o trabalho ficou simplesmente perfeito. Pedi um site de portfólio para mostrar meus designs e a VarejoCode entregou algo muito além do que eu imaginava. ',
    strong: 'O site é moderno, rápido, totalmente responsivo e deixou meu trabalho muito mais profissional.',
    after: ' Foi tudo ágil, sem enrolação, e o resultado ficou lindo. Recomendo de verdade!!!',
    author: '@myriam_whitte_07820',
    project: 'Myriam, site de portfólio',
    image: '/images/projects/myriam.webp',
    viaVarejoCode: true,
  },
  {
    before: 'InfoClass é top demais, cara. ',
    strong: 'Interface limpa e funciona que é uma beleza.',
    after: ' Exatamente o que eu precisava pra apresentar',
    author: '@willian08',
    project: 'InfoClass, organizador da vida escolar',
    image: '/images/projects/infoclass.webp',
    viaVarejoCode: false,
  },
]

export const technicalServices = [
  { title: 'Desenvolvimento Full-Stack', desc: 'Aplicações web completas do back ao front, com foco em performance, segurança e experiência do usuário.' },
  { title: 'DevOps & CI/CD', desc: 'Pipelines automatizados de build, test e deploy. Infraestrutura como código com Docker, Kubernetes e GitHub Actions.' },
  { title: 'APIs & Microserviços', desc: 'Arquitetura de APIs RESTful e GraphQL, microserviços escaláveis com Node.js, Python e Go.' },
  { title: 'Cloud & Infraestrutura', desc: 'Configuração e gestão de ambientes na AWS, GCP e Cloudflare. Escalabilidade e alta disponibilidade.' },
  { title: 'Performance & Otimização', desc: 'Diagnóstico e resolução de gargalos. Caching, otimização de queries, profiling e monitoramento.' },
  { title: 'Consultoria Técnica', desc: 'Análise de arquitetura, code review, definição de stack tecnológica e guia para times de desenvolvimento.' },
]

export const skills = [
  { category: 'Linguagens', items: ['Node.js', 'Python', 'Rust', 'TypeScript', 'JavaScript', 'Go', 'C#', 'C++', 'PHP', 'Bash/Shell'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Figma'] },
  { category: 'Backend', items: ['Express', 'FastAPI', 'NestJS', 'PHP', 'GraphQL', 'REST APIs', 'WebSockets'] },
  { category: 'Banco de Dados', items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Prisma', 'Drizzle ORM'] },
  { category: 'DevOps & CI/CD', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Terraform', 'Ansible'] },
  { category: 'Cloud', items: ['AWS', 'GCP', 'Oracle Cloud', 'SquareCloud', 'Vercel', 'Railway', 'Cloudflare', 'Nginx'] },
  { category: 'Ferramentas', items: ['Git', 'Linux', 'PowerShell', 'Batch', 'Vim', 'VSCode', 'Postman', 'Jest'] },
  { category: 'Outros', items: ['Baixo Nível (Windows)', 'Microservices', 'Event-Driven', 'Monorepo', 'TDD', 'Clean Code', 'System Design'] },
]
