# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Estrutura para reutilização

A API visual reutilizável fica concentrada em `src/components/`. Composições específicas desta demonstração ficam em `src/demo/`, evitando misturar primitives do Design System com telas e painéis de exemplo.

```text
src/
├── components/
│   ├── Badge.jsx
│   ├── Breadcrumbs.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── CopyableValue.jsx
│   ├── DateTimePicker.jsx
│   ├── Icon.jsx
│   ├── ImageUpload.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── Sidebar.jsx
│   ├── Slider.jsx
│   ├── Table.jsx
│   ├── Tabs.jsx
│   ├── ThemeSelector.jsx
│   ├── Toast.jsx
│   ├── Toggle.jsx
│   └── index.js
├── demo/
│   ├── ComponentsPanel.jsx
│   ├── LoginScreen.jsx
│   ├── MetricCard.jsx
│   ├── OriginsPanel.jsx
│   ├── OverviewPanel.jsx
│   └── TokensPanel.jsx
└── App.jsx
```

`src/components/index.js` é o ponto central de exportação. Outros projetos podem copiar a pasta de componentes ou importar os elementos necessários a partir desse barrel file:

```jsx
import {
  Button,
  DateTimePicker,
  ImageUpload,
  Input,
  Pagination,
  Slider,
  Toggle,
} from './components/index.js'
```

Arquivos em `src/demo/` demonstram composição e integração, mas não fazem parte da API de primitives do Design System.

Ao reutilizar componentes em outro projeto, também devem ser levados os tokens/utilities necessários de `src/index.css`. O barrel file facilita descoberta e importação, mas alguns componentes exportados ainda preservam conteúdo específico da demonstração: `Breadcrumbs`, `Modal`, `Sidebar` e `Table`. O catálogo em `DESIGN_SYSTEM.md` registra explicitamente essas limitações para que o consumidor saiba quando parametrizar o componente antes do uso em domínio real.

## Diretrizes aplicadas

- Paleta Amazon: `#131921`, `#232f3e`, `#ffd814`, `#ff9900`, `#febd69`, `#f0f2f2`, `#ffffff`, com `#2162a1` como link no tema claro e acento/seleção no tema escuro, links hover `#0c3353` no claro e neutro funcional `#e6e6e6`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#2162a1` no tema claro com hover `#0c3353`; no tema escuro, `#febd69` com hover `#ffd814`; sem underline em ambos;
- Ubuntu para títulos, Ubuntu Sans para interface/corpo e Ubuntu Sans Mono para dados técnicos;
- Ícones Lucide (subset local dos SVG nodes para manter o demo autocontido);
- Componentes sem borda por padrão, com exceção de inputs e controles de formulário desta variante, que usam borda neutra explícita;
- Todos os inputs visíveis usam formato `pill` (`radius-full`);
- Links não utilizam underline em hover e mudam para a cor de hover definida pelo tema (`#0c3353` no claro e `#ffd814` no escuro);
- Radius alto, com elementos de ação/seleção e busca em formato pill;
- Sombras discretas para separar superfícies;
- Sidebar com hover `ghost` e rolagem interna clean;
- Estados selecionados e controles baseados em `accent` no tema escuro usam `#2162a1`, com foreground claro para contraste;
- Estados de hover, foco, seleção e ícones auxiliares usam tokens semânticos equivalentes entre claro e escuro, evitando combinações de baixo contraste;
- Toggle, Slider e input compacto de data/hora com popover customizado, horário, formato `pt-BR`, ação `Agora` e cálculo interno em `America/Fortaleza`;
- O campo de horário oculta o indicador nativo do navegador e mantém apenas o ícone de relógio do próprio componente;
- O thumb do Toggle permanece centralizado verticalmente na trilha em todos os estados e, quando desativado, continua visível por borda e sombra;
- Paginação reutilizável com página ativa circular, navegação `Anterior`/`Próximo` usando ícones Lucide `MoveLeft`/`MoveRight`, elipses, total de itens e seletor de itens por página;
- O seletor de itens por página usa `ChevronDown` Lucide próprio, com espaçamento interno controlado, em vez da seta nativa do navegador;
- Upload de imagens com drag & drop, seleção por clique, JPEG/PNG/WebP, até 5 arquivos de 5 MB cada, previews e remoção individual;
- Tela de login em tela cheia (`100dvh × 100%`) como porta de entrada obrigatória da demo, com escala tipográfica ampliada; após autenticação com `demo` / `demo`, a aplicação é exibida;
- Toasts semânticos para sucesso, informação, aviso e erro, com auto-dismiss em 5 segundos e barra regressiva visual.

A especificação completa está em `DESIGN_SYSTEM.md`.

## Dependências e fontes atuais

- Runtime: React `19.3.0` e React DOM `19.3.0`;
- UI: Tailwind CSS `4.3.3`, integrado por `@tailwindcss/vite` `4.3.3`;
- Tooling: Vite `8.3.0` e `@vitejs/plugin-react` `6.1.1`;
- Ícones: Lucide como fonte visual principal via subset local em `src/components/Icon.jsx`; ícones sociais de marca no footer usam subset local MingCute Core Regular em `src/components/SocialIcon.jsx`; nenhuma biblioteca de ícones React está instalada;
- Fontes carregadas do Google Fonts: Ubuntu Sans `400/500/600`, Ubuntu Sans Mono `400/500/600` e Ubuntu `600/700`.

## Versionamento

- Projeto: `v0.3.0`;
- Variante de paleta `amazon`: `v0.0.18`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Ícones sociais: https://www.mingcute.com/;
- Paleta: https://www.amazon.com.br/;
- Tipografia: https://fonts.google.com/.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
