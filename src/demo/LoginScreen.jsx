import { useState } from 'react'
import { Button, Icon, Input, Toggle } from '../components/index.js'
import { loginContent } from './demoData.js'

function LoginBrandPanel() {
  return (
    <div className="login-panel-gradient relative h-full overflow-hidden bg-primary text-primary-contrast">
      <div className="relative z-10 flex h-full flex-col p-7 sm:p-9 lg:p-10">
        <div className="my-auto py-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-contrast/8 px-3 py-1.5 text-sm font-semibold text-primary-contrast/70">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {loginContent.brandPanel.eyebrow}
          </div>
          <h2 className="max-w-lg font-heading text-4xl font-bold leading-tight sm:text-5xl">
            {loginContent.brandPanel.title}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-primary-contrast/58">
            {loginContent.brandPanel.description}
          </p>

          <div className="mt-8 space-y-3">
            {loginContent.brandPanel.highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-base text-primary-contrast/75">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/16 text-accent dark:bg-accent/35 dark:text-accent-contrast">
                  <Icon name="check" size={14} />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="text-sm text-primary-contrast/35">{loginContent.brandPanel.footer}</div>
      </div>
    </div>
  )
}

export function LoginScreen({ onAuthenticated }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (
      username === loginContent.credentials.username
      && password === loginContent.credentials.password
    ) {
      setError('')
      onAuthenticated?.()
      return
    }

    setError(loginContent.invalidCredentialsMessage)
  }

  return (
    <section className="min-h-[100dvh] w-full bg-surface text-text-primary">
      <div className="grid min-h-[100dvh] w-full lg:grid-cols-[1.08fr_0.92fr]">
        <LoginBrandPanel />

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="min-h-[36rem] w-full max-w-xl rounded-xl bg-surface p-10 shadow-lg sm:p-12 lg:p-14">
            <div className="mb-8">
              <h2 className="font-heading text-3xl font-bold text-text-primary sm:text-4xl">{loginContent.form.title}</h2>
              <p className="mt-3 text-base leading-7 text-text-secondary/65">
                {loginContent.form.description}
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <Input
                id="login-username"
                label={loginContent.form.username.label}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoFocus
                placeholder={loginContent.form.username.placeholder}
                icon="users"
                size="lg"
              />
              <Input
                id="login-password"
                label={loginContent.form.password.label}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                placeholder={loginContent.form.password.placeholder}
                icon="lock"
                error={error}
                size="lg"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Toggle label={loginContent.form.rememberLabel} defaultChecked size="md" fullWidth={false} />
                <button type="button" className="text-left text-sm font-semibold text-link transition hover:text-link-hover">
                  {loginContent.form.forgotLabel}
                </button>
              </div>

              <Button className="w-full text-base" type="submit">
                <Icon name="logIn" size={17} />
                {loginContent.form.submitLabel}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
