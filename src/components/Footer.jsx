import { SocialIcon } from './SocialIcon.jsx'

export function Footer({
  brandName,
  copyright,
  version,
  technologyLabel,
  socialLinks = [],
  logo,
  logoSrc,
  logoAlt,
  logoLabel = 'Logo institucional',
  className = '',
}) {
  return (
    <footer className={`mt-12 min-h-44 border-t border-border py-10 text-sm text-text-secondary/65 ${className}`}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          {logo ?? (logoSrc ? (
            <img
              src={logoSrc}
              alt={logoAlt ?? brandName ?? logoLabel}
              className="h-16 w-16 shrink-0 object-contain"
            />
          ) : (
            <div
              aria-label={logoLabel}
              className="h-16 w-16 shrink-0 rounded-md bg-surface shadow-xs"
            />
          ))}
          <div>
            <div className="font-heading text-base font-bold text-text-primary">{brandName}</div>
            <div className="mt-1">{copyright}</div>

            <nav className="mt-4 flex flex-wrap items-center gap-2" aria-label={`Redes sociais e contatos de ${brandName}`}>
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  aria-label={link.label}
                  title={link.label}
                  className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-surface text-text-secondary/70 shadow-xs transition hover:bg-selection hover:text-selection-contrast"
                >
                  <SocialIcon name={link.id} size={20} />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:text-right">
          <div>{technologyLabel}</div>
          <span className="mt-3 inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-contrast shadow-xs">{version}</span>
        </div>
      </div>
    </footer>
  )
}
