import { useEffect, useState } from 'react'
import {
  Breadcrumbs,
  Button,
  Footer,
  Icon,
  Input,
  Sidebar,
  Tabs,
  ThemeSelector,
  TypographySelector,
  Toast,
  TOAST_DURATION_MS,
} from './components/index.js'
import { ComponentsPanel } from './demo/ComponentsPanel.jsx'
import { CreateProjectModal } from './demo/CreateProjectModal.jsx'
import {
  AUTH_STORAGE_KEY,
  appBrand,
  appContent,
  breadcrumbs,
  footerContent,
  sidebarSections,
  sidebarUser,
  socialLinks,
  tabs,
  variantVersion,
} from './demo/demoData.js'
import { LoginScreen } from './demo/LoginScreen.jsx'
import { OriginsPanel } from './demo/OriginsPanel.jsx'
import { OverviewPanel } from './demo/OverviewPanel.jsx'
import { TokensPanel } from './demo/TokensPanel.jsx'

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
    const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS)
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
      <Sidebar
        mobileOpen={mobileMenu}
        onClose={() => setMobileMenu(false)}
        brand={appBrand}
        sections={sidebarSections}
        activeItemId="overview"
        user={sidebarUser}
        onLogout={handleLogout}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
      <CreateProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <div className="lg:pl-sidebar">
        <header className="sticky top-0 z-20 flex h-18 items-center bg-background/90 px-3 shadow-xs backdrop-blur md:px-4">
          <button className="focus-ring mr-3 rounded-full p-2 text-text-primary transition hover:bg-surface lg:hidden" onClick={() => setMobileMenu(true)} aria-label={appContent.mobileMenuLabel}><Icon name="menu" /></button>
          <div className="hidden min-w-0 flex-1 md:block">
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-[28rem] max-w-[36vw] md:block"><Input icon="search" clearable inputClassName="h-12 text-[15px]" aria-label={appContent.search.label} placeholder={appContent.search.placeholder} /></div>
            <TypographySelector />
            <ThemeSelector />
            <button className="focus-ring relative grid h-10 w-10 place-items-center rounded-full bg-surface text-text-secondary/70 shadow-xs transition hover:text-link" aria-label={appContent.notificationsLabel}>
              <Icon name="bell" size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-accent" />
            </button>
            <Button onClick={() => setModalOpen(true)}><Icon name="plus" size={17} /> <span className="hidden sm:inline">{appContent.newProjectLabel}</span></Button>
          </div>
        </header>

        <main className="w-full px-3 py-6 md:px-4 md:py-8">
          <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/55">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> {appContent.hero.eyebrow}
              </div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-text-primary md:text-[2.15rem]">{appContent.hero.title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary/75 md:text-base">{appContent.hero.description}</p>
            </div>
            <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'overview' && <OverviewPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'components' && <ComponentsPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'tokens' && <TokensPanel />}
          {activeTab === 'origins' && <OriginsPanel />}

          <Footer
            {...footerContent}
            version={variantVersion}
            socialLinks={socialLinks}
          />
        </main>
      </div>
    </div>
  )
}
