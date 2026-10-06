/*
 * Subconjunto local de ícones MingCute Core Regular usado no footer.
 * Fonte: https://github.com/mingcute-design/mingcute-icons
 * Licença: Apache-2.0.
 */

const socialIconNodes = {
  linkedin: [
    { d: 'M8 8h.002M8 11v5m3-6v2m0 0v4m0-4c0-.5.917-1.783 2-2 1.38-.276 3 .5 3 2v4M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 2 },
  ],
  instagram: [
    { d: 'M16.5 7.5h.002M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-7 8h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 2 },
  ],
  web: [
    { d: 'M20 11H4m3-3h.01M10 8h.01M13 8h.01M5 19h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeWidth: 2 },
  ],
  mail: [
    { d: 'm3 6.5 8.68 7.233a.5.5 0 0 0 .64 0L21 6.5M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
  ],
  whatsapp: [
    { d: 'm3.5 20.5-.96-.282a1 1 0 0 0 1.242 1.241zm3.26-.959.283.96zm.422.062.536-.844zM21 12h-1a8 8 0 0 1-8 8v2c5.523 0 10-4.477 10-10zm-9-9v1a8 8 0 0 1 8 8h2c0-5.523-4.477-10-10-10zm-9 9h1a8 8 0 0 1 8-8V2C6.477 2 2 6.477 2 12zm1.397 4.818.844-.536A7.96 7.96 0 0 1 4 12H2c0 1.968.57 3.805 1.553 5.354zM3.5 20.5l.96.282.958-3.26-.96-.282-.958-.283-.96 3.26zm3.26-.959-.282-.96-3.26.96.282.959.282.96 3.26-.96zM12 21v-1a7.96 7.96 0 0 1-4.282-1.241l-.536.844-.536.844A9.96 9.96 0 0 0 12 22zm-5.24-1.459.283.96a.48.48 0 0 1-.397-.054l.536-.844.536-.844a1.52 1.52 0 0 0-1.24-.177zm-2.363-2.723-.844.536a.48.48 0 0 1-.053-.397l.959.283.96.282a1.52 1.52 0 0 0-.178-1.24z', fill: 'currentColor' },
    { d: 'M14.374 16.576c-.682-.025-2.613-.291-4.636-2.314-2.022-2.022-2.289-3.954-2.314-4.636a2 2 0 0 1 .063-.526l.008-.03a2.79 2.79 0 0 1 1.607-1.886.7.7 0 0 1 .684.075c.682.497 1.174 1.225 1.593 1.844l.135.199a.71.71 0 0 1-.121.94l-.924.685a.23.23 0 0 0-.067.292c.21.38.581.946 1.007 1.372.427.427 1.02.823 1.426 1.055.105.06.238.026.304-.076l.601-.915a.71.71 0 0 1 .973-.157l.128.088c.636.439 1.351.932 1.885 1.615a.7.7 0 0 1 .089.703 2.78 2.78 0 0 1-1.88 1.6l-.035.01a2 2 0 0 1-.526.062', fill: 'currentColor', fillRule: 'evenodd', clipRule: 'evenodd' },
  ],
}

export function SocialIcon({ name, size = 20, className = '' }) {
  const nodes = socialIconNodes[name] ?? socialIconNodes.web

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      {nodes.map((attrs, index) => <path key={`${name}-${index}`} {...attrs} />)}
    </svg>
  )
}
