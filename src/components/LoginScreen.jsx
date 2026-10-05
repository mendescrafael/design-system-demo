import { useState } from 'react'
import { Button } from './Button.jsx'
import { Icon } from './Icon.jsx'
import { Input } from './Input.jsx'
import { Toggle } from './Toggle.jsx'

function LoginBrandPanel() {
  return (
    <div className="flex h-full flex-col bg-primary p-7 text-white sm:p-9 lg:p-10">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-accent font-heading text-sm font-bold text-primary">N</div>
        <div>
          <div className="font-heading text-sm font-bold">NexaCloud</div>
          <div className="text-xs text-white/45">Control Center</div>
        </div>
      </div>

      <div className="my-auto py-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/70">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Ambiente demonstrativo
        </div>
        <h2 className="max-w-lg font-heading text-3xl font-bold leading-tight sm:text-4xl">
          Operações com clareza, do acesso ao resultado.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-white/58">
          Uma entrada simples e segura para uma interface operacional de alta densidade, sem ruído visual.
        </p>

        <div className="mt-8 space-y-3">
          {[
            'Tema claro, escuro ou seguindo o sistema',
            'Controles acessíveis e navegação por teclado',
            'Sessão demonstrativa isolada do backend',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm text-white/75">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/16 text-accent">
                <Icon name="check" size={14} />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="text-xs text-white/35">Design System Demo · variante MongoDB</div>
    </div>
  )
}

export function LoginScreen({ onAuthenticated }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [authenticated, setAuthenticated] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (username === 'demo' && password === 'demo') {
      setError('')
      setAuthenticated(true)
      return
    }

    setAuthenticated(false)
    setError('Usuário ou senha inválidos. Use demo / demo.')
  }

  const reset = () => {
    setUsername('')
    setPassword('')
    setError('')
    setAuthenticated(false)
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
      <div className="grid min-h-[620px] lg:grid-cols-[1.08fr_0.92fr]">
        <LoginBrandPanel />

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            {authenticated ? (
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent/18 text-accent">
                  <Icon name="circleCheck" size={32} />
                </div>
                <div className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/50">Sessão iniciada</div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-text-primary">Acesso liberado</h2>
                <p className="mt-3 text-sm leading-6 text-text-secondary/65">
                  As credenciais demonstrativas foram validadas com sucesso.
                </p>
                <div className="mt-7 space-y-3">
                  <Button className="w-full" onClick={onAuthenticated}>
                    <Icon name="logIn" size={17} />
                    Abrir painel
                  </Button>
                  <Button className="w-full" variant="ghost" onClick={reset}>Voltar ao login</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-text-secondary">
                    <Icon name="lock" size={14} />
                    Acesso seguro
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-text-primary">Bem-vindo de volta</h2>
                  <p className="mt-2 text-sm leading-6 text-text-secondary/65">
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
                    placeholder="Digite seu usuário"
                    icon="users"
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
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Toggle label="Manter conectado" defaultChecked />
                    <button type="button" className="text-left text-xs font-semibold text-link hover:text-link-hover hover:underline">
                      Esqueci minha senha
                    </button>
                  </div>

                  <Button className="w-full" type="submit">
                    <Icon name="logIn" size={17} />
                    Entrar
                  </Button>
                </form>

                <div className="mt-6 rounded-sm border border-border bg-background/70 p-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary/45">Credenciais da demo</div>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-text-primary">
                    <span>usuário: demo</span>
                    <span>senha: demo</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
