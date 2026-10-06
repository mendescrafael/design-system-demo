import { useEffect, useState } from 'react'
import {
  Breadcrumbs,
  Button,
  Icon,
  Input,
  Modal,
  Sidebar,
  SocialIcon,
  Tabs,
  ThemeSelector,
  Toast,
} from './components/index.js'
import { ComponentsPanel } from './demo/ComponentsPanel.jsx'
import { LoginScreen } from './demo/LoginScreen.jsx'
import { OriginsPanel } from './demo/OriginsPanel.jsx'
import { OverviewPanel } from './demo/OverviewPanel.jsx'
import { TokensPanel } from './demo/TokensPanel.jsx'

const tabs = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'components', label: 'Componentes' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'origins', label: 'Origens' },
]

const AUTH_STORAGE_KEY = 'design-system-demo-authenticated'

const socialLinks = [
  { id: 'linkedin', label: 'LinkedIn da Cookies Tecnologia', href: 'https://www.linkedin.com/company/cookies-tecnologia/', external: true },
  { id: 'instagram', label: 'Instagram da Cookies Tecnologia', href: 'https://www.instagram.com/cookiestecnologia/', external: true },
  { id: 'web', label: 'Site oficial da Cookies Tecnologia', href: 'https://cookiestecnologia.com.br/', external: true },
  { id: 'mail', label: 'E-mail contato@cookiestecnologia.com.br', href: 'mailto:contato@cookiestecnologia.com.br', external: false },
  { id: 'whatsapp', label: 'WhatsApp (99) 99999-9999', href: 'https://wa.me/5599999999999', external: true },
]

function getStoredAuthentication() {
  if (typeof window === 'undefined') return false

  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function persistAuthentication(value) {
  try {
    if (value) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, 'true')
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  } catch {
    // O demo continua funcional durante a sessão mesmo sem acesso ao localStorage.
  }
}


export default function App() {
  const [authenticated, setAuthenticated] = useState(getStoredAuthentication)
  const [activeTab, setActiveTab] = useState('overview')
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (type = 'success', overrides = {}) => {
    setToast({ type, ...overrides, id: Date.now() })
  }

  const handleAuthenticated = () => {
    persistAuthentication(true)
    setAuthenticated(true)
  }

  const handleLogout = () => {
    persistAuthentication(false)
    setAuthenticated(false)
    setActiveTab('overview')
    setModalOpen(false)
    setToast(null)
    setMobileMenu(false)
  }

  if (!authenticated) {
    return <LoginScreen onAuthenticated={handleAuthenticated} />
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Sidebar mobileOpen={mobileMenu} onClose={() => setMobileMenu(false)} onLogout={handleLogout} />
      <Toast toast={toast} onClose={() => setToast(null)} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-18 items-center bg-background/90 px-3 shadow-xs backdrop-blur md:px-4">
          <button className="focus-ring mr-3 rounded-full p-2 text-text-primary transition hover:bg-surface lg:hidden" onClick={() => setMobileMenu(true)} aria-label="Abrir menu"><Icon name="menu" /></button>
          <div className="hidden min-w-0 flex-1 md:block">
            <Breadcrumbs />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-[28rem] max-w-[36vw] md:block"><Input icon="search" clearable inputClassName="h-12 text-[15px]" aria-label="Busca global" placeholder="Busca global..." /></div>
            <ThemeSelector />
            <button className="focus-ring relative grid h-10 w-10 place-items-center rounded-full bg-surface text-text-secondary/70 shadow-xs transition hover:text-link" aria-label="Notificações">
              <Icon name="bell" size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-accent" />
            </button>
            <Button onClick={() => setModalOpen(true)}><Icon name="plus" size={17} /> <span className="hidden sm:inline">Novo projeto</span></Button>
          </div>
        </header>

        <main className="w-full px-3 py-6 md:px-4 md:py-8">
          <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/55">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> Design System Demo
              </div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-text-primary md:text-[2.15rem]">Painel operacional</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary/75 md:text-base">Exemplo funcional de um Design System aplicado a uma interface moderna com componentes, tokens e estados reutilizáveis.</p>
            </div>
            <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'overview' && <OverviewPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'components' && <ComponentsPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'tokens' && <TokensPanel />}
          {activeTab === 'origins' && <OriginsPanel />}

          <footer className="mt-12 min-h-44 border-t border-border py-10 text-sm text-text-secondary/65">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div
                  aria-label="Espaço reservado para o logo da Cookies Tecnologia"
                  className="h-16 w-16 shrink-0 rounded-md bg-surface shadow-xs"
                />
                <div>
                  <div className="font-heading text-base font-bold text-text-primary">Cookies Tecnologia</div>
                  <div className="mt-1">© 2026 Cookies Tecnologia</div>

                  <nav className="mt-4 flex flex-wrap items-center gap-2" aria-label="Redes sociais e contatos da Cookies Tecnologia">
                    {socialLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noreferrer noopener' : undefined}
                        aria-label={link.label}
                        title={link.label}
                        className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-surface text-text-secondary/70 shadow-xs transition hover:bg-accent/12 hover:text-accent dark:hover:bg-accent dark:hover:text-accent-contrast"
                      >
                        <SocialIcon name={link.id} size={20} />
                      </a>
                    ))}
                  </nav>
                </div>
              </div>

              <div className="lg:text-right">
                <div>Design System Demo · React + Tailwind CSS · Lucide + MingCute</div>
                <span className="mt-3 inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-white shadow-xs">v0.0.15</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
