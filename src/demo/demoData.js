import companyLogo from '../assets/logo.svg'

export const variantVersion = 'v0.0.29'
export const AUTH_STORAGE_KEY = 'design-system-demo-authenticated'

export const tabs = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'components', label: 'Componentes' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'origins', label: 'Origens' },
]

export const breadcrumbs = [
  { id: 'workspace', label: 'Workspace', href: '#', icon: 'home' },
  { id: 'overview', label: 'Visão geral', current: true, expandable: true },
]

export const appBrand = {
  name: 'Cookies Tecnologia',
  logoSrc: companyLogo,
  logoAlt: 'Logo da Cookies Tecnologia',
}

export const sidebarSections = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      { id: 'overview', label: 'Visão geral', icon: 'grid' },
      { id: 'clients', label: 'Clientes', icon: 'users' },
      { id: 'billing', label: 'Faturamento', icon: 'card' },
      { id: 'reports', label: 'Relatórios', icon: 'chart' },
    ],
  },
  {
    id: 'system',
    label: 'Sistema',
    items: [
      { id: 'settings', label: 'Configurações', icon: 'settings' },
    ],
  },
]

export const sidebarUser = {
  initials: 'RM',
  name: 'Rafael Mendes',
  role: 'Administrador',
}

export const footerContent = {
  brandName: 'Cookies Tecnologia',
  copyright: '© 2026 Cookies Tecnologia',
  technologyLabel: 'Design System Demo · React + Tailwind CSS · Lucide + MingCute',
  logoSrc: companyLogo,
  logoAlt: 'Logo da Cookies Tecnologia',
}

export const socialLinks = [
  { id: 'linkedin', label: 'LinkedIn da Cookies Tecnologia', href: 'https://www.linkedin.com/company/cookies-tecnologia/', external: true },
  { id: 'instagram', label: 'Instagram da Cookies Tecnologia', href: 'https://www.instagram.com/cookiestecnologia/', external: true },
  { id: 'web', label: 'Site oficial da Cookies Tecnologia', href: 'https://cookiestecnologia.com.br/', external: true },
  { id: 'mail', label: 'E-mail contato@cookiestecnologia.com.br', href: 'mailto:contato@cookiestecnologia.com.br', external: false },
  { id: 'whatsapp', label: 'WhatsApp (99) 99999-9999', href: 'https://wa.me/5599999999999', external: true },
]

export const appContent = {
  mobileMenuLabel: 'Abrir menu',
  search: {
    label: 'Busca global',
    placeholder: 'Busca global...',
  },
  notificationsLabel: 'Notificações',
  newProjectLabel: 'Novo projeto',
  hero: {
    eyebrow: 'Design System Demo',
    title: 'Painel operacional',
    description: 'Exemplo funcional de um Design System aplicado a uma interface moderna com componentes, tokens e estados reutilizáveis.',
  },
}

export const loginContent = {
  credentials: {
    username: 'demo',
    password: 'demo',
  },
  invalidCredentialsMessage: 'Usuário ou senha inválidos.',
  brandPanel: {
    eyebrow: 'Ambiente demonstrativo',
    title: 'Operações com clareza, do acesso ao resultado.',
    description: 'Uma entrada simples e segura para uma interface operacional de alta densidade, sem ruído visual.',
    highlights: [
      'Tema claro, escuro ou seguindo o sistema',
      'Controles acessíveis e navegação por teclado',
      'Sessão demonstrativa isolada do backend',
    ],
    footer: 'Design System Demo · variante MongoDB',
  },
  form: {
    title: 'Bem-vindo de volta',
    description: 'Entre com suas credenciais para acessar o ambiente demonstrativo.',
    username: {
      label: 'Usuário',
      placeholder: 'Digite seu usuário',
    },
    password: {
      label: 'Senha',
      placeholder: 'Digite sua senha',
    },
    rememberLabel: 'Manter conectado',
    forgotLabel: 'Esqueci minha senha',
    submitLabel: 'Entrar',
  },
}

export const componentsPanelContent = {
  actions: {
    header: {
      eyebrow: 'Actions',
      title: 'Buttons & Badges',
      description: 'Ações em formato pill; bordas aparecem somente na variante outline.',
    },
    buttons: [
      { label: 'Primary', action: 'openModal' },
      { label: 'Secondary', variant: 'secondary' },
      { label: 'Outline', variant: 'outline' },
      { label: 'Ghost', variant: 'ghost' },
      { label: 'Danger', variant: 'danger' },
    ],
    badges: [
      { label: 'Ativo', tone: 'success' },
      { label: 'Pendente', tone: 'warning' },
      { label: 'Falhou', tone: 'danger' },
      { label: 'Processando', tone: 'info' },
      { label: 'Novo', tone: 'accent' },
      { label: 'Rascunho' },
    ],
    toastButtons: [
      { label: 'Sucesso', type: 'success', icon: 'circleCheck' },
      { label: 'Informação', type: 'info', icon: 'info' },
      { label: 'Aviso', type: 'warning', icon: 'alertTriangle' },
      { label: 'Erro', type: 'error', icon: 'circleX' },
    ],
  },
  forms: {
    header: {
      eyebrow: 'Forms',
      title: 'Inputs',
      description: 'Campos em formato pill, com borda neutra, surface e ring de foco derivado do token accent.',
    },
    inputs: [
      { label: 'Pesquisar', icon: 'search', clearable: true, placeholder: 'Buscar cliente...' },
      { label: 'E-mail', placeholder: 'nome@empresa.com', hint: 'Usado para notificações da conta.' },
      { label: 'Identificador técnico', defaultValue: 'acc_01J8N7M2Q4', className: 'sm:col-span-2' },
    ],
  },
  controls: {
    header: {
      eyebrow: 'Controls',
      title: 'Toggle & Slider',
      description: 'Controles compactos, acessíveis e orientados a estado.',
    },
    toggles: [
      { label: 'Notificações automáticas', description: 'Receber alertas sobre mudanças importantes.', defaultChecked: true },
      { label: 'Modo compacto', description: 'Reduz a densidade vertical das listagens.' },
      { label: 'Acesso externo', description: 'Indisponível neste ambiente de demonstração.', disabled: true },
    ],
    sliders: [
      { label: 'Limite de uso', defaultValue: 68, suffix: '%' },
      { label: 'Retenção', min: 7, max: 90, defaultValue: 30, suffix: ' dias' },
    ],
  },
  dateTime: {
    header: {
      eyebrow: 'Date & Time',
      title: 'Data e hora',
      description: 'Input compacto com calendário moderno, horário e formato regional brasileiro.',
    },
  },
  table: {
    header: {
      eyebrow: 'Data display',
      title: 'Tabela',
      description: 'Separação por superfície e zebra striping, sem divisórias automáticas.',
    },
  },
  upload: {
    header: {
      eyebrow: 'Files',
      title: 'Upload de imagens',
      description: 'Seleção múltipla por clique ou arraste, com validação e preview local.',
    },
  },
  pagination: {
    header: {
      eyebrow: 'Navigation',
      title: 'Paginação',
      description: 'Navegação por páginas com total de itens e controle de quantidade exibida.',
    },
    totalItems: 248,
    defaultPage: 1,
    defaultPageSize: 25,
  },
}

export const overviewContent = {
  metrics: [
    { label: 'Receita mensal', value: 'R$ 84,2 mil', change: '+12,4%', detail: 'vs. mês anterior' },
    { label: 'Clientes ativos', value: '1.284', change: '+8,1%', detail: '94 novos neste mês' },
    { label: 'Taxa de conversão', value: '7,8%', change: '+1,2 p.p.', detail: 'últimos 30 dias' },
  ],
  recentProjects: {
    eyebrow: 'Operations',
    title: 'Projetos recentes',
    description: 'Visão consolidada dos workspaces em operação.',
    actionLabel: 'Ver todos',
  },
  usage: {
    badge: 'Growth',
    title: 'Uso da plataforma',
    description: 'Seu workspace está usando 68% da capacidade mensal.',
    value: 68,
    minLabel: '68%',
    maxLabel: '100%',
    actionLabel: 'Novo projeto',
  },
  api: {
    eyebrow: 'API principal',
    value: 'nxc_live_7KW3R9PX',
    description: 'Valores técnicos usam a família monoespaçada do preset ativo e superfície neutra para reforçar semântica e copiabilidade.',
  },
}

export const originsContent = {
  header: {
    eyebrow: 'Resources',
    title: 'Origens',
    description: 'Referências externas utilizadas por esta variante do Design System.',
  },
  items: [
    {
      type: 'Ícones',
      name: 'Ícones: Lucide',
      url: 'https://lucide.dev/icons/',
      description: 'Catálogo de ícones utilizado pela interface.',
    },
    {
      type: 'Ícones de marca',
      name: 'Ícones sociais: MingCute',
      url: 'https://www.mingcute.com/',
      description: 'Fonte dos ícones sociais utilizados no footer.',
    },
    {
      type: 'Paleta',
      name: 'Paleta: MongoDB',
      url: 'https://www.mongodb.com/',
      description: 'Referência de origem da paleta MongoDB desta variante.',
    },
    {
      type: 'Tipografia',
      name: 'Fontes: Google Fonts',
      url: 'https://fonts.google.com/',
      description: 'Origem das famílias dos presets Ubuntu e Montserrat disponíveis nesta variante.',
    },
  ],
}

export const tokensContent = {
  colorsHeader: {
    eyebrow: 'Foundation',
    title: 'Cores',
    description: 'Valores lidos diretamente dos CSS custom properties. O nome de cada token reflete seu papel semântico real em cada tema.',
  },
  tokenDefinitions: [
    {
      token: 'primary',
      label: 'Primária',
      source: { light: '--palette-primary', dark: '--palette-primary' },
      usage: {
        light: 'Estrutura escura, overlays e hover de ações secundárias.',
        dark: 'Estrutura base; coincide cromaticamente com o background.',
      },
    },
    {
      token: 'primary-contrast',
      label: 'Foreground sobre primária',
      source: { light: '--palette-on-dark', dark: '--palette-on-dark' },
      usage: {
        light: 'Texto e ícones sobre superfícies primary.',
        dark: 'Texto e ícones sobre superfícies primary.',
      },
    },
    {
      token: 'secondary',
      label: 'Secundária',
      source: { light: '--palette-secondary', dark: '--palette-secondary' },
      usage: {
        light: 'Button.secondary, badges de versão e estrutura secundária.',
        dark: 'Button.secondary; coincide cromaticamente com a surface.',
      },
    },
    {
      token: 'secondary-contrast',
      label: 'Foreground sobre secundária',
      source: { light: '--palette-on-dark', dark: '--palette-on-dark' },
      usage: {
        light: 'Texto e ícones sobre superfícies secondary.',
        dark: 'Texto e ícones sobre superfícies secondary.',
      },
    },
    {
      token: 'selection',
      label: 'Seleção',
      source: { light: '--palette-secondary', dark: '--palette-dark-accent' },
      usage: {
        light: 'Tabs, Sidebar, ThemeSelector, TypographySelector, Breadcrumb atual, paginação e hover social.',
        dark: 'Tabs, Sidebar, ThemeSelector, TypographySelector, Breadcrumb atual, paginação e hover social.',
      },
    },
    {
      token: 'selection-contrast',
      label: 'Foreground sobre seleção',
      source: { light: '--palette-on-dark', dark: '--palette-dark-accent-contrast' },
      usage: {
        light: 'Texto e ícones sobre estados selecionados.',
        dark: 'Texto e ícones sobre estados selecionados.',
      },
    },
    {
      token: 'accent',
      label: 'Acento',
      source: { light: '--palette-light-accent', dark: '--palette-dark-accent' },
      usage: {
        light: 'Foco, Toggle, Slider, calendário e estados de acento.',
        dark: 'Foco, Toggle, Slider, calendário e estados de acento.',
      },
    },
    {
      token: 'accent-contrast',
      label: 'Foreground sobre acento',
      source: { light: '--palette-light-accent-contrast', dark: '--palette-dark-accent-contrast' },
      usage: {
        light: 'Texto e ícones sobre superfícies preenchidas com accent.',
        dark: 'Texto e ícones sobre superfícies preenchidas com accent.',
      },
    },
    {
      token: 'brand-accent',
      label: 'Acento de marca / CTA',
      source: { light: '--palette-brand-accent', dark: '--palette-brand-accent' },
      usage: {
        light: 'Button.primary, marca e indicadores de destaque.',
        dark: 'Button.primary, marca e indicadores de destaque.',
      },
    },
    {
      token: 'brand-accent-contrast',
      label: 'Foreground sobre CTA de marca',
      source: { light: '--palette-primary', dark: '--palette-primary' },
      usage: {
        light: 'Texto e ícones sobre Button.primary.',
        dark: 'Texto e ícones sobre Button.primary.',
      },
    },
    {
      token: 'accent-soft',
      label: 'Acento suave',
      source: { light: '--palette-accent-soft', dark: '--palette-accent-soft' },
      usage: {
        light: 'Hover do Button.primary.',
        dark: 'Hover do Button.primary; também coincide com a cor de link.',
      },
    },
    {
      token: 'background',
      label: 'Background',
      source: { light: '--palette-light-background', dark: '--palette-dark-background' },
      usage: {
        light: 'Fundo da aplicação e hovers/superfícies neutras.',
        dark: 'Fundo da aplicação e da Sidebar.',
      },
    },
    {
      token: 'surface',
      label: 'Surface',
      source: { light: '--palette-light-surface', dark: '--palette-dark-surface' },
      usage: {
        light: 'Cards, inputs, popovers e superfícies elevadas.',
        dark: 'Cards, inputs, popovers e superfícies elevadas.',
      },
    },
    {
      token: 'text-primary',
      label: 'Texto principal',
      source: { light: '--palette-light-text-primary', dark: '--palette-dark-text-primary' },
      usage: {
        light: 'Conteúdo de maior contraste e hierarquia.',
        dark: 'Conteúdo de maior contraste e hierarquia.',
      },
    },
    {
      token: 'text-secondary',
      label: 'Texto secundário',
      source: { light: '--palette-light-text-secondary', dark: '--palette-dark-text-secondary' },
      usage: {
        light: 'Conteúdo auxiliar e labels.',
        dark: 'Conteúdo auxiliar e labels.',
      },
    },
    {
      token: 'text-muted',
      label: 'Texto muted',
      source: { light: '--palette-light-text-muted', dark: '--palette-dark-text-muted' },
      usage: {
        light: 'Eyebrows, metadados e conteúdo de baixa ênfase.',
        dark: 'Eyebrows, metadados e conteúdo de baixa ênfase.',
      },
    },
    {
      token: 'link',
      label: 'Link',
      source: { light: '--palette-light-link', dark: '--palette-dark-link' },
      usage: {
        light: 'Links semânticos e ações textuais.',
        dark: 'Links semânticos e ações textuais.',
      },
    },
    {
      token: 'link-hover',
      label: 'Link hover',
      source: { light: '--palette-light-link-hover', dark: '--palette-dark-link-hover' },
      usage: {
        light: 'Hover de links semânticos.',
        dark: 'Hover de links semânticos.',
      },
    },
    {
      token: 'border',
      label: 'Borda',
      source: { light: '--palette-light-border', dark: '--palette-dark-border' },
      usage: {
        light: 'Borda padrão de inputs e divisores necessários.',
        dark: 'Borda padrão de inputs e divisores necessários.',
      },
    },
    {
      token: 'border-soft',
      label: 'Borda suave',
      source: { light: '--palette-light-border-soft', dark: '--palette-dark-border-soft' },
      usage: {
        light: 'Separação de baixa ênfase.',
        dark: 'Separação de baixa ênfase.',
      },
    },
    {
      token: 'border-strong',
      label: 'Borda forte',
      source: { light: '--palette-light-border-strong', dark: '--palette-dark-border-strong' },
      usage: {
        light: 'Hover de inputs e controles que exigem maior definição.',
        dark: 'Hover de inputs e controles que exigem maior definição.',
      },
    },
  ],
  themes: [
    { id: 'light', label: 'Tema claro' },
    { id: 'dark', label: 'Tema escuro' },
  ],
  typography: {
    header: {
      eyebrow: 'Typography',
      title: 'Famílias tipográficas',
      description: 'A variante permite alternar em tempo real entre os presets Ubuntu e Montserrat sem alterar os tokens semânticos.',
    },
    heading: {
      role: 'Heading',
      sample: 'Interfaces com clareza e presença.',
    },
    body: {
      role: 'UI & Body',
      sample: 'Interface limpa, alta legibilidade e densidade apropriada para fluxos operacionais.',
    },
    mono: {
      role: 'Technical',
      sample: 'API_KEY=NXC_01J8Q4F7M2',
    },
    geometry: {
      label: 'Geometria',
      pill: 'pill',
      input: 'pill input',
      card: '16px card',
      modal: '24px modal',
    },
  },
}

export const createProjectModalContent = {
  eyebrow: 'Workspace',
  title: 'Criar novo projeto',
  description: 'Configure os dados iniciais. Você poderá alterar tudo depois.',
  cancelLabel: 'Cancelar',
  submitLabel: 'Criar projeto',
  fields: {
    name: {
      label: 'Nome do projeto',
      placeholder: 'Ex.: Portal de clientes',
    },
    identifier: {
      label: 'Identificador',
      defaultValue: 'PRJ-8NK2M4',
      hint: 'Identificadores usam a família monoespaçada do preset tipográfico ativo.',
    },
  },
  generatedKey: {
    label: 'Chave gerada',
    value: 'sk_live_8NK2M4XQ',
  },
}

export const projectTableContent = {
  columns: {
    project: 'Projeto',
    owner: 'Responsável',
    status: 'Status',
    plan: 'Plano',
    usage: 'Uso',
  },
  rows: [
    { name: 'Aurora Commerce', key: 'PRJ-AU48K1', owner: 'Marina Costa', status: { label: 'Ativo', tone: 'success' }, plan: 'Growth', usage: '82%' },
    { name: 'Northstar Cloud', key: 'PRJ-NS19D7', owner: 'Lucas Alves', status: { label: 'Revisão', tone: 'warning' }, plan: 'Scale', usage: '64%' },
    { name: 'Studio Delta', key: 'PRJ-SD73P2', owner: 'Beatriz Lima', status: { label: 'Ativo', tone: 'success' }, plan: 'Growth', usage: '48%' },
    { name: 'Atlas Data', key: 'PRJ-AT91L6', owner: 'João Martins', status: { label: 'Pausado', tone: 'neutral' }, plan: 'Starter', usage: '21%' },
  ],
}
