import { useState } from 'react'
import { Button, Icon, Input, Toggle } from '../components/index.js'

function LoginBrandPanel() {
  return (
    <div className="flex h-full flex-col bg-primary p-7 text-primary-contrast sm:p-9 lg:p-10">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-accent font-heading text-sm font-bold text-accent-contrast">N</div>
        <div>
          <div className="font-heading text-base font-bold">NexaCloud</div>
          <div className="text-sm text-primary-contrast/45">Control Center</div>
        </div>
      </div>

      <div className="my-auto py-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-contrast/8 px-3 py-1.5 text-sm font-semibold text-primary-contrast/70">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Ambiente demonstrativo
        </div>
        <h2 className="max-w-lg font-heading text-4xl font-bold leading-tight sm:text-5xl">
          Operações com clareza, do acesso ao resultado.
        </h2>
        <p className="mt-4 max-w-lg text-base leading-7 text-primary-contrast/58">
          Uma entrada simples e segura para uma interface operacional de alta densidade, sem ruído visual.
        </p>

        <div className="mt-8 space-y-3">
          {[
            'Tema claro, escuro ou seguindo o sistema',
            'Controles acessíveis e navegação por teclado',
            'Sessão demonstrativa isolada do backend',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-base text-primary-contrast/75">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/16 text-accent dark:bg-accent/35 dark:text-accent-contrast">
                <Icon name="check" size={14} />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="text-sm text-primary-contrast/35">Design System Demo · variante Amazon</div>
    </div>
  )
}

export function LoginScreen({ onAuthenticated }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (username === 'demo' && password === 'demo') {
      setError('')
      onAuthenticated?.()
      return
    }

    setError('Usuário ou senha inválidos.')
  }

  return (
    <section className="min-h-[100dvh] w-full bg-surface text-text-primary">
      <div className="grid min-h-[100dvh] w-full lg:grid-cols-[1.08fr_0.92fr]">
        <LoginBrandPanel />

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="min-h-[36rem] w-full max-w-xl rounded-xl bg-surface p-10 shadow-lg sm:p-12 lg:p-14">
            <div className="mb-8">
              <h2 className="font-heading text-3xl font-bold text-text-primary sm:text-4xl">Bem-vindo de volta</h2>
              <p className="mt-3 text-base leading-7 text-text-secondary/65">
                Entre com suas credenciais para acessar o ambiente demonstrativo.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <Input
                id="login-username"
                label="Usuário"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoFocus
                placeholder="Digite seu usuário"
                icon="users"
                size="lg"
              />
              <Input
                id="login-password"
                label="Senha"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                icon="lock"
                error={error}
                size="lg"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Toggle label="Manter conectado" defaultChecked size="lg" />
                <button type="button" className="text-left text-sm font-semibold text-link transition hover:text-link-hover">
                  Esqueci minha senha
                </button>
              </div>

              <Button className="w-full text-base" type="submit">
                <Icon name="logIn" size={17} />
                Entrar
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
