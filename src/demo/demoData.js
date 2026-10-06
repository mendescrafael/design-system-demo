import companyLogo from '../assets/logo.svg'

export const variantVersion = 'v0.0.20'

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

export const AUTH_STORAGE_KEY = 'design-system-demo-authenticated'
