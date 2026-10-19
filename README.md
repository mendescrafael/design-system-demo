# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Estrutura para reutilização

A API visual reutilizável fica concentrada em `src/components/`. Composições específicas desta demonstração ficam em `src/demo/`, evitando misturar primitives do Design System com telas e painéis de exemplo.

```text
src/
├── assets/
│   └── logo.svg
├── components/
│   ├── Badge.jsx
│   ├── Breadcrumbs.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── CopyableValue.jsx
│   ├── DateTimePicker.jsx
│   ├── Footer.jsx
│   ├── Icon.jsx
│   ├── ImageUpload.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── semanticStyles.js
│   ├── Sidebar.jsx
│   ├── Slider.jsx
│   ├── SocialIcon.jsx
│   ├── Table.jsx
│   ├── Tabs.jsx
│   ├── ThemeSelector.jsx
│   ├── TypographySelector.jsx
│   ├── Toast.jsx
│   ├── Toggle.jsx
│   └── index.js
├── demo/
│   ├── ComponentsPanel.jsx
│   ├── CreateProjectModal.jsx
│   ├── demoData.js
│   ├── LoginScreen.jsx
│   ├── MetricCard.jsx
│   ├── OriginsPanel.jsx
│   ├── OverviewPanel.jsx
│   ├── ProjectTable.jsx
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

Ao reutilizar componentes em outro projeto, também devem ser levados os tokens/utilities necessários de `src/index.css`. `Breadcrumbs`, `Modal`, `Sidebar`, `Table` e `Footer` recebem conteúdo/estado por props. Todo o conteúdo textual e os dados de domínio específicos da demonstração ficam centralizados em `src/demo/demoData.js`; os demais arquivos de `src/demo/` concentram composição, comportamento e renderização. O logo demonstrativo fica em `src/assets/logo.svg` e é referenciado uma única vez por `demoData.js`, sendo reutilizado por Sidebar e Footer.

## Diretrizes aplicadas

- Paleta Amazon: `#131921`, `#232f3e`, `#ffd814`, `#ff9900`, `#febd69`, `#f0f2f2`, `#ffffff`, com `#2162a1` como link no tema claro e acento/seleção no tema escuro, links hover `#0c3353` no claro e neutro funcional `#e6e6e6`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Tipografia selecionável em tempo real por `TypographySelector`, com preset padrão `Ubuntu`, alternativa `Montserrat`, persistência em `localStorage` (`design-system-demo-typography`) e aplicação por `data-typography` no elemento `<html>`;
- Links: `#2162a1` no tema claro com hover `#0c3353`; no tema escuro, `#febd69` com hover `#ffd814`; sem underline em ambos;
- Dois presets tipográficos em runtime: `Ubuntu` (`Ubuntu` / `Ubuntu Sans` / `Ubuntu Sans Mono`) e `Montserrat` (`Montserrat` / `Inter` / `JetBrains Mono`), mantendo `font-heading`, `font-body` e `font-mono` como contratos semânticos;
- Componentes de interface consomem somente os contratos tipográficos semânticos; nomes concretos de famílias ficam restritos à configuração dos presets, à pré-visualização do `TypographySelector` e à inspeção da aba Tokens;
- Ícones Lucide (subset local dos SVG nodes para manter o demo autocontido), com `strokeWidth=1` como espessura padrão;
- Componentes sem borda por padrão; inputs visíveis usam borda neutra explícita, enquanto controles com contrato próprio seguem sua semântica — o `Toggle` inativo usa `border-soft` e o `Slider` é explicitamente borderless;
- Todos os inputs visíveis usam formato `pill` (`radius-full`);
- Links não utilizam underline em hover e mudam para a cor de hover definida pelo tema (`#0c3353` no claro e `#ffd814` no escuro);
- Radius alto, com elementos de ação/seleção e busca em formato pill;
- Sombras discretas para separar superfícies;
- Sidebar com hover `ghost` e rolagem interna clean;
- Estados selecionados equivalentes usam o token `selection`: `#232f3e` no tema claro e `#2162a1` no escuro, com `selection-contrast` como foreground;
- Estados de hover, foco, seleção e ícones auxiliares usam tokens semânticos equivalentes entre claro e escuro, evitando combinações de baixo contraste;
- A paleta possui uma única fonte de verdade em CSS custom properties; a aba Tokens lê esses valores diretamente, sem duplicar hex em JavaScript;
- `src/demo/demoData.js` é a fonte única de copy e dados fictícios da demonstração: shell, login, catálogo de componentes, overview, tabela, modal, Tokens e Origins consomem esse módulo em vez de manter textos de domínio inline;
- Valores semânticos compartilhados de feedback (success/info/warning/danger), largura da Sidebar e duração dos Toasts foram centralizados para evitar divergência entre componentes;
- Toggle, Slider e input compacto de data/hora com popover customizado; `DateTimePicker` aceita `locale` e `timeZone`, usando `pt-BR` e `America/Fortaleza` como defaults da demo;
- O campo de horário oculta o indicador nativo do navegador e mantém apenas o ícone de relógio do próprio componente;
- O thumb do Toggle permanece centralizado verticalmente na trilha em todos os estados; quando inativo, trilha e thumb usam `border-soft`, com `surface` e sombra discreta preservando a forma do thumb;
- O `Slider` neutraliza a aparência nativa do navegador e estiliza track, progress e thumb por uma única classe reutilizável `slider-control`; track e thumb não possuem borda em WebKit/Blink nem Firefox, e reutilizam `accent`, `border-soft`, `spacing`, `radius-full` e `shadow-xs`;
- Paginação reutilizável com página ativa circular, navegação `Anterior`/`Próximo` usando ícones Lucide `MoveLeft`/`MoveRight`, elipses, total de itens e seletor de itens por página;
- O seletor de itens por página usa `ChevronDown` Lucide próprio, com espaçamento interno controlado, em vez da seta nativa do navegador;
- Upload de imagens com drag & drop, seleção por clique, JPEG/PNG/WebP, até 5 arquivos de 5 MB cada, previews e remoção individual;
- Tela de login em tela cheia (`100dvh × 100%`) como porta de entrada obrigatória da demo, sem marca institucional no login; o painel esquerdo usa o gradiente reutilizável `login-panel-gradient`, derivado apenas da paleta escura e sem asset de imagem; após autenticação com `demo` / `demo`, a sessão é persistida localmente até logout explícito;
- O Toggle `Manter conectado` está presente como demonstração visual do primitive, mas seu estado ainda não governa a persistência: na implementação atual, qualquer autenticação válida é persistida em `localStorage` até logout explícito;
- Toasts semânticos para sucesso, informação, aviso e erro, com auto-dismiss em 5 segundos e barra regressiva visual.

A especificação completa está em `DESIGN_SYSTEM.md`.

## Dependências e fontes atuais

- Runtime: React `19.3.0` e React DOM `19.3.0`;
- UI: Tailwind CSS `4.3.3`, integrado por `@tailwindcss/vite` `4.3.3`;
- Tooling: Vite `8.3.0` e `@vitejs/plugin-react` `6.1.1`;
- Ícones: Lucide como fonte visual principal via subset local em `src/components/Icon.jsx`; ícones sociais de marca no footer usam subset local MingCute Core Regular em `src/components/SocialIcon.jsx`; nenhuma biblioteca de ícones React está instalada;
- Fontes carregadas do Google Fonts: Ubuntu `600/700`, Ubuntu Sans `400/500/600`, Ubuntu Sans Mono `400/500/600`, Montserrat `600/700`, Inter `400/500/600` e JetBrains Mono `400/500/600`.

## Versionamento

- Projeto: `v0.3.0`;
- Variante de paleta `amazon`: `v0.0.29`.
- Branch canônica da variante: `amazon`; diferenças tipográficas são presets internos, não branches separadas.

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

O Vite 8 mantém `build.cssMinify: false` em `vite.config.js` para evitar uma segunda minificação CSS com Lightning CSS, que pode sinalizar as diretivas Tailwind `@theme` e `@custom-variant` como regras desconhecidas. O plugin `@tailwindcss/vite` continua responsável pelo processamento dessas diretivas e, em produção (`NODE_ENV=production`), pela otimização do CSS. Não remover essas diretivas para ocultar avisos.
