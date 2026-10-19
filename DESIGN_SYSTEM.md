# Design System Demo

## 1. Direção visual

A identidade visual da plataforma deve transmitir tecnologia, confiabilidade, clareza, modernidade e maturidade de produto.

O design deve seguir uma abordagem contemporânea para produtos digitais, com interfaces limpas, boa densidade de informação, hierarquia visual clara e componentes consistentes entre diferentes módulos da aplicação.

A experiência deve priorizar:

- Legibilidade;
- Simplicidade;
- Previsibilidade;
- Consistência;
- Acessibilidade;
- Eficiência operacional;
- Baixo ruído visual;
- Destaque controlado para ações importantes;

A interface não deve parecer excessivamente decorativa. Elementos visuais devem possuir função clara dentro da experiência.

O resultado esperado é uma estética tecnológica e premium, sem recorrer ao padrão genérico de interfaces corporativas predominantemente azuis.


### 1.1. Framework de UI e arquitetura de componentes

A implementação oficial do Design System deve utilizar **Tailwind CSS** como framework de UI e **React** como camada de componentes.

Responsabilidades:

```text
Tailwind CSS
→ theme variables e design tokens
→ utilities de layout, espaçamento, cor, tipografia, radius, sombra e estados
→ responsividade e variantes de interação

React
→ componentes reutilizáveis
→ props e variantes semânticas
→ composição e comportamento
→ acessibilidade e integração com os fluxos da aplicação
```

O Tailwind deve ser integrado ao Vite pela integração oficial recomendada para a versão utilizada no projeto, preferencialmente pelo plugin `@tailwindcss/vite`.

Na integração atual com Vite 8, `vite.config.js` mantém `build.cssMinify: false` para não executar uma segunda minificação CSS com Lightning CSS após o processamento pelo `@tailwindcss/vite`. A otimização de produção permanece sob responsabilidade do plugin Tailwind (comportamento padrão quando `NODE_ENV=production`). Isso evita os diagnósticos `Unknown at rule: @theme` e `Unknown at rule: @custom-variant` na etapa de minificação do Vite sem suprimir diretivas necessárias. `@theme static` e `@custom-variant dark` devem permanecer no CSS de origem e ser processadas pelo Tailwind antes da entrega do artefato.

A folha principal deve importar o framework pelo mecanismo oficial:

```css
@import "tailwindcss";
```

Os design tokens que precisam gerar utilities devem ser definidos com o modelo CSS-first do Tailwind, usando `@theme` ou `@theme static`. Variáveis CSS comuns em `:root` devem ser reservadas a valores que não precisem participar da geração de utilities.

Exemplo conceitual:

```css
@theme static {
    --color-primary: #001e2b;
    --color-primary-contrast: #ffffff;
    --color-secondary: #023430;
    --color-secondary-contrast: #ffffff;
    --color-selection: #023430;
    --color-selection-contrast: #ffffff;
    --color-accent: #00ed64;
    --color-accent-contrast: #001e2b;
    --color-brand-accent: #00ed64;
    --color-brand-accent-contrast: #001e2b;
    --color-accent-soft: #00d95b;
    --color-background: #fafafa;
    --color-surface: #ffffff;
    --color-link: #023430;
    --color-link-hover: #00d95b;

    --font-heading: "Ubuntu", sans-serif;
    --font-body: "Ubuntu Sans", sans-serif;
    --font-mono: "Ubuntu Sans Mono", monospace;
}
```

A UI não deve ser construída como um catálogo paralelo de classes CSS próprias para cada componente. Combinações recorrentes de utilities devem ser encapsuladas em componentes React.

Componentes implementados e exportados pela variante:

```text
Badge
Breadcrumbs
Button
Card / CardHeader
CopyableValue
DateTimePicker
Footer
Icon
ImageUpload
Input
Modal
Pagination
Sidebar
SocialIcon
Slider
Table
Tabs
ThemeSelector
TypographySelector
Toast
Toggle
```

Esses componentes vivem em `src/components/` e devem expor variantes e estados por props semânticas e preservar atributos HTML nativos quando aplicável. `className` é um mecanismo complementar de composição somente nos componentes que o expõem em seu contrato público; o catálogo oficial abaixo registra as props principais de cada primitive.

Composições específicas da aplicação demonstrativa devem ficar separadas em `src/demo/`. Atualmente isso inclui `LoginScreen`, `CreateProjectModal`, `ProjectTable`, `MetricCard`, `OverviewPanel`, `ComponentsPanel`, `TokensPanel` e `OriginsPanel`. `demoData.js` funciona como fonte única de conteúdo da demo: copy, labels, descrições, dados fictícios, navegação, branding, credenciais demonstrativas, referências externas e metadados de versão. Os demais arquivos de `src/demo/` devem concentrar apenas composição, comportamento e renderização. Esses arquivos servem como exemplos de integração e **não constituem a API de primitives do Design System**.

O arquivo `src/components/index.js` é o ponto oficial de exportação para facilitar descoberta, cópia e reutilização dos componentes entre projetos.

`Breadcrumbs`, `Modal`, `Sidebar`, `Table` e `Footer` devem permanecer data-agnostic: conteúdo de domínio, linhas/colunas, usuário, navegação, links sociais e textos institucionais entram por props. Dados específicos desta demo pertencem a `src/demo/demoData.js`; componentes e composições não devem duplicar copy de domínio inline quando esse conteúdo puder ser referenciado a partir desse módulo.

Não utilizar simultaneamente outro framework ou biblioteca de componentes, como Bootstrap, Material UI, Chakra ou equivalente, salvo decisão arquitetural futura explícita.

### 1.2. Política de dependências do Design System

A camada visual deve permanecer enxuta e previsível. A baseline instalada nesta branch é:

```text
Runtime
React                19.3.0
React DOM            19.3.0

UI / build
Tailwind CSS         4.3.3
@tailwindcss/vite    4.3.3
Vite                 8.3.0
@vitejs/plugin-react 6.1.1
```

Lucide é o sistema visual de ícones, mas **`lucide-react` não está instalado nesta demo**. O projeto usa um subset local dos SVG nodes do Lucide em `src/components/Icon.jsx`, mantendo o artefato autocontido.

`Vite`, `@vitejs/plugin-react` e `@tailwindcss/vite` são tooling e não fazem parte da API pública dos componentes.

Bibliotecas adicionais de UI, styling, composição de classes ou primitives não devem ser adicionadas sem necessidade arquitetural explícita. Dependências como Material UI, Chakra, Bootstrap, Radix UI, Headless UI, `clsx`, `classnames`, CVA ou equivalentes devem ser avaliadas caso a caso e não fazem parte da baseline do sistema.

Também não deve ser usado Tailwind via CDN em produção.

---

## 2. Paleta de cores

### 2.1. Cores principais

A variante `mongodb` utiliza uma paleta inspirada na identidade visual do MongoDB. Os valores cromáticos foram consolidados a partir da referência de paleta desta variante e confrontados com o site e os recursos oficiais de marca do MongoDB.

Referências externas:

- https://www.mongodb.com/
- https://www.mongodb.com/company/newsroom/brand-resources

A referência ao MongoDB é exclusivamente cromática. Tipografia, geometria, componentes, arquitetura React/Tailwind e demais regras do Design System permanecem próprias deste projeto.

```text
Primária:              #001e2b
Secundária:            #023430
Seleção (tema claro):  #023430
Seleção (tema escuro): #00ed64
Acento (tema claro):   #00ed64
Acento (tema escuro):  #00ed64
Texto sobre acento:
  claro:                #001e2b
  escuro:               #001e2b
Marca / botão primário:#00ed64
Acento suave:          #00d95b
Background:            #fafafa
Surface:               #ffffff
Texto principal:       #001e2b
Texto secundário:      #4c5c59
Texto muted:           #72807d
Borda:                 #d9dfd5
Borda suave:           #e8ece5
Borda forte:           #bcc7c2
Link:                  #023430
Link hover:            #00d95b
```

### Cor primária — `#001e2b`

A cor primária representa a base estrutural mais escura da variante MongoDB e pode ser utilizada em fundos de alta hierarquia, overlays e áreas institucionais.

### Cor secundária — `#023430`

A cor secundária cria profundidade dentro da família de tons escuros da variante e é usada por ações secundárias e estruturas equivalentes. O estado de seleção consome o token semântico `selection`, que aponta para `secondary` no tema claro.

### Acento / estados interativos

O token `accent` utiliza `#00ed64` nos temas claro e escuro. Ele é usado em foco e controles interativos como Toggle, Slider e calendário; seleção de navegação e estados equivalentes usam o token separado `selection`. Elementos preenchidos com `accent` usam `#001e2b` por meio de `accent-contrast`.

### Marca e botão primário — `#00ed64`

O verde `#00ed64` representa a marca e também o acento principal desta variante. `Button.primary` usa `brand-accent` com foreground `#001e2b`; `#00d95b` funciona como `accent-soft` para hover/active.

### Background e surface

```text
Background: #fafafa
Surface:    #ffffff
```

### Neutros funcionais

```text
Texto principal:  #001e2b
Texto secundário: #4c5c59
Texto muted:      #72807d
Borda:            #d9dfd5
Borda suave:      #e8ece5
Borda forte:      #bcc7c2
```

Esses tons preservam a leve dominante esverdeada da paleta MongoDB e evitam introduzir neutros desconectados da identidade.

### Links

No tema claro:

```text
Link:       #023430
Link hover: #00d95b
```

No tema escuro:

```text
Link:       #00ed64
Link hover: #00d95b
```

Em todos os temas, links semânticos não devem receber `underline` em hover. O tema claro usa `#023430` e o escuro `#00ed64`; o hover usa `#00d95b` em ambos. Essas cores devem ser declaradas pelos próprios componentes/utilities de link; a regra global `a:hover` não deve impor `color`, evitando sobrescrever estados de componentes que também utilizam elementos `<a>`.

### 2.2. Temas claro, escuro e sistema

A plataforma deve oferecer três preferências explícitas de tema: `Claro`, `Escuro` e `Sistema`.

O seletor deve permanecer em uma área global e de acesso imediato, preferencialmente no topo da aplicação junto à busca e demais controles globais. A apresentação adotada é um menu suspenso compacto em formato `pill`, somente com ícones.

```css
/* Tema claro */
:root,
[data-theme="light"] {
    --color-background: #fafafa;
    --color-surface: #ffffff;
    --color-text-primary: #001e2b;
    --color-text-secondary: #4c5c59;
    --color-text-muted: #72807d;
    --color-link: #023430;
    --color-link-hover: #00d95b;
}

/* Tema escuro */
[data-theme="dark"] {
    --color-background: #001e2b;
    --color-surface: #023430;
    --color-selection: #00ed64;
    --color-selection-contrast: #001e2b;
    --color-accent: #00ed64;
    --color-accent-contrast: #001e2b;
    --color-text-primary: #fafafa;
    --color-text-secondary: #d9dfd5;
    --color-text-muted: #bcc7c2;
    --color-link: #00ed64;
    --color-link-hover: #00d95b;

    --color-border: rgb(188 199 194 / 0.20);
    --color-border-soft: rgb(188 199 194 / 0.12);
    --color-border-strong: rgb(188 199 194 / 0.38);

    --shadow-xs: 0 1px 2px rgb(0 0 0 / 0.20);
    --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.22), 0 3px 8px rgb(0 0 0 / 0.16);
    --shadow-md: 0 4px 16px rgb(0 0 0 / 0.24);
    --shadow-lg: 0 10px 30px rgb(0 0 0 / 0.28);
}
```

O modo `Sistema` deve continuar acompanhando `prefers-color-scheme`, inclusive mudanças durante a sessão, com persistência local da preferência quando possível.

O `index.html` resolve a preferência persistida antes do bootstrap do React, aplicando `data-theme`, `data-theme-preference`, `color-scheme` e `meta[name="theme-color"]`. O `ThemeSelector` assume a atualização em runtime. Essa duplicação controlada evita flash de tema incorreto na carga inicial.


#### ThemeSelector — menu suspenso somente com ícones

O `ThemeSelector` deve permanecer no mesmo ponto do header, junto aos controles globais. Sua apresentação é um **menu suspenso compacto somente com ícones**:

- O botão fechado exibe o ícone da preferência atual (`Sun`, `Moon` ou `Monitor`) e o indicador de abertura do menu;
- O dropdown exibe somente os três ícones, sem os rótulos visuais `Claro`, `Escuro` e `Sistema`;
- Os nomes das opções devem permanecer disponíveis por `aria-label` e `title`;
- O gatilho deve expor `aria-haspopup="menu"` e `aria-expanded`;
- As opções devem usar semântica equivalente a `menuitemradio` com `aria-checked`;
- O menu deve fechar após seleção, clique fora do componente ou tecla `Escape`;
- Na ausência de preferência persistida, `Sistema` é o padrão;
- `Claro` e `Escuro` sobrescrevem a preferência do sistema operacional;
- `Sistema` deve acompanhar `prefers-color-scheme` em tempo real enquanto permanecer selecionado;
- A preferência deve continuar persistida em `localStorage` pela chave `design-system-demo-theme`.
- Em runtime, `ThemeSelector` deve obter a cor de `meta[name="theme-color"]` a partir das CSS custom properties; os dois valores no script inline de `index.html` são uma exceção mínima e intencional para o bootstrap anterior ao carregamento do CSS/React.

#### Seleção por tema

O token `selection` consolida estados selecionados equivalentes: `#023430` no tema claro com `#ffffff` e `#00ed64` no tema escuro com `#001e2b`. Tabs, Sidebar, ThemeSelector, TypographySelector, Breadcrumb atual, paginação e hover dos links sociais devem consumir `selection` + `selection-contrast`, sem repetir condicionais cromáticas por tema.

---

## 3. Paleta funcional

```css
@theme static {
    --color-primary: #001e2b;
    --color-secondary: #023430;
    --color-accent: #00ed64;
    --color-accent-contrast: #001e2b;
    --color-brand-accent: #00ed64;
    --color-accent-soft: #00d95b;
    --color-background: #fafafa;
    --color-surface: #ffffff;
    --color-text-primary: #001e2b;
    --color-text-secondary: #4c5c59;
    --color-text-muted: #72807d;
    --color-link: #023430;
    --color-link-hover: #00d95b;
    --color-border: #d9dfd5;
    --color-border-soft: #e8ece5;
    --color-border-strong: #bcc7c2;
}
```

Cores semânticas de sucesso, atenção, erro e informação continuam independentes da identidade de marca.

Os valores cromáticos efetivos devem ter **uma única fonte de verdade** em CSS custom properties de origem (`--palette-*`) em `src/index.css`. Os tokens semânticos `--color-*` referenciam essas propriedades. A aba `Tokens` deve ler os valores das próprias custom properties, sem duplicar hex em JavaScript. `selection`, `*-contrast`, `background`, `surface`, textos, links e bordas devem ser nomeados pelo papel real que exercem, mesmo quando dois tokens coincidirem cromaticamente em um tema. Valores compostos reutilizáveis que não precisam gerar utilities Tailwind, como `--gradient-login-panel`, podem permanecer em `:root`, mas devem ser derivados exclusivamente dos tokens/paleta existentes e nunca duplicar cores hardcoded no componente.

---

## 4. Contraste e acessibilidade

```text
#001e2b sobre #fafafa  → aproximadamente 16,48:1
#ffffff sobre #001e2b  → aproximadamente 17,20:1
#ffffff sobre #023430  → aproximadamente 13,67:1
#001e2b sobre #00ed64  → aproximadamente 10,89:1
#023430 sobre #ffffff  → aproximadamente 13,67:1
#00ed64 sobre #001e2b  → aproximadamente 10,89:1
```

Superfícies preenchidas por `accent` ou `brand-accent` (`#00ed64`) usam `#001e2b` como foreground nos dois temas. No tema claro, links usam `#023430`; no tema escuro, `#00ed64`; o hover usa `#00d95b` em ambos, sem underline.

A acessibilidade permanece requisito estrutural do Design System.

**Contraste dos links:** `#023430` sobre `#ffffff` apresenta contraste alto para texto normal. O hover `#00d95b`, definido como regra visual desta variante, possui contraste reduzido sobre superfícies claras e não deve ser usado como cor de texto persistente; se conformidade AA também for exigida durante hover, esse token deverá ser revisto.

---

### Origens da variante

Os recursos externos utilizados pela variante devem permanecer centralizados também na aba `Origens` do demo.

- Ícones: https://lucide.dev/icons/
- Ícones sociais: https://www.mingcute.com/
- Paleta: https://www.mongodb.com/
- Tipografia: https://fonts.google.com/

---

## 5. Sistema tipográfico

A variante `mongodb` utiliza três papéis tipográficos semânticos e oferece dois presets intercambiáveis em runtime.

```text
Preset Ubuntu
Títulos:       Ubuntu
Corpo/UI:      Ubuntu Sans
Monoespaçado:  Ubuntu Sans Mono

Preset Montserrat
Títulos:       Montserrat
Corpo/UI:      Inter
Monoespaçado:  JetBrains Mono
```

Os componentes nunca devem depender diretamente do nome de uma família. Eles consomem exclusivamente `font-heading`, `font-body` e `font-mono`. O preset ativo redefine esses três tokens por `data-typography` no elemento `<html>`.

O preset padrão é `ubuntu`. O `TypographySelector` permite alternância imediata para `montserrat`, persistindo a preferência em `localStorage` pela chave `design-system-demo-typography`. O bootstrap em `index.html` restaura a preferência antes da inicialização do React para reduzir troca visual durante a carga.

Na demo atual, `src/index.css` carrega pelo Google Fonts:

```text
Ubuntu Sans       400 / 500 / 600
Ubuntu Sans Mono  400 / 500 / 600
Ubuntu            600 / 700
Inter             400 / 500 / 600
JetBrains Mono    400 / 500 / 600
Montserrat        600 / 700
```

---

## 6. Papel tipográfico de títulos

`font-heading` representa elementos de maior hierarquia visual.

Mapeamento por preset:

```text
ubuntu     → Ubuntu
montserrat → Montserrat
```

Aplicações:

- `h1`, `h2` e `h3`;
- Títulos de páginas e cards;
- Chamadas de destaque;
- Grandes métricas;
- Elementos institucionais;
- Headings de landing pages.

Pesos recomendados:

```text
600 — SemiBold
700 — Bold
```

Exemplo:

```jsx
<h1 className="font-heading font-bold">Título principal</h1>
<h3 className="font-heading font-semibold">Título secundário</h3>
```

As famílias de heading não devem substituir `font-body` em textos longos.

Referências: https://fonts.google.com/specimen/Ubuntu e https://fonts.google.com/specimen/Montserrat.

---

## 7. Papel tipográfico de interface e conteúdo

`font-body` é a tipografia padrão da aplicação.

Mapeamento por preset:

```text
ubuntu     → Ubuntu Sans
montserrat → Inter
```

Ela deve ser utilizada em parágrafos, menus, tabelas, formulários, labels, botões, badges, filtros, modais, notificações, breadcrumbs, tooltips, Sidebar, navegação e dashboards.

Pesos recomendados:

```text
400 — Regular
500 — Medium
600 — SemiBold
```

Exemplo:

```jsx
<p className="font-body font-normal">
    Conteúdo da interface
</p>
```

Referências: https://fonts.google.com/specimen/Ubuntu+Sans e https://fonts.google.com/specimen/Inter.

---

## 8. Papel tipográfico monoespaçado

`font-mono` possui função semântica e identifica conteúdo técnico ou estruturado.

Mapeamento por preset:

```text
ubuntu     → Ubuntu Sans Mono
montserrat → JetBrains Mono
```

Pode ser aplicado em chaves de acesso, tokens, IDs, UUIDs, hashes, códigos Pix, identificadores, comandos, terminal, logs, IPs, URLs técnicas, snippets e valores copiáveis.

Exemplo:

```jsx
<code className="font-mono">AH-VWFXR1XZN5</code>
```

A família monoespaçada não deve ser usada meramente como decoração.

Referências: https://fonts.google.com/specimen/Ubuntu+Sans+Mono e https://fonts.google.com/specimen/JetBrains+Mono.

---

## 9. Tokens e seleção tipográfica

A implementação deve manter os tokens semânticos como único contrato entre componentes e tipografia.

```css
@theme static {
    --font-heading: "Ubuntu", sans-serif;
    --font-body: "Ubuntu Sans", sans-serif;
    --font-mono: "Ubuntu Sans Mono", monospace;
}

[data-typography="ubuntu"] {
    --font-heading: "Ubuntu", sans-serif;
    --font-body: "Ubuntu Sans", sans-serif;
    --font-mono: "Ubuntu Sans Mono", monospace;
}

[data-typography="montserrat"] {
    --font-heading: "Montserrat", sans-serif;
    --font-body: "Inter", sans-serif;
    --font-mono: "JetBrains Mono", monospace;
}
```

As utilities continuam estáveis:

```text
font-heading
font-body
font-mono
```

O `TypographySelector` deve:

- usar `role="menu"` e opções `menuitemradio`;
- indicar o preset ativo por `aria-checked`;
- fechar após seleção, clique externo ou `Escape`;
- aplicar o preset por `document.documentElement.dataset.typography`;
- persistir a escolha em `localStorage`;
- manter `Ubuntu` como fallback quando a preferência persistida for inválida ou indisponível.

A troca de preset não deve exigir condicionais tipográficas dentro dos componentes React.

---

## 10. Superfícies e cards

A plataforma deve utilizar superfícies claramente separadas, priorizando contraste de superfície, espaçamento e elevação em vez de bordas.

O padrão deve combinar:

- Background geral cinza-claro e neutro;
- Cards brancos;
- Ausência de bordas por padrão;
- Sombras suaves e funcionais;
- Cantos visivelmente arredondados;

O padrão deve ser materializado por um componente React `Card` que encapsule as utilities Tailwind correspondentes a superfície, radius e elevação. Bordas só devem ser adicionadas quando forem estritamente necessárias para legibilidade, separação ou estado.

Exemplo conceitual:

```jsx
<Card>
    {children}
</Card>
```

Evite repetir manualmente a mesma combinação de utilities em cada tela.

A sombra deve sugerir profundidade, não fazer o componente parecer flutuante de forma exagerada.

Cards também podem existir sem sombra em áreas de alta densidade quando a separação por superfície e espaçamento for suficiente. Bordas não devem ser usadas como substituto automático da elevação.

---

## 11. Border radius

A interface deve utilizar cantos claramente arredondados como parte da identidade visual.

Sempre que um componente utilizar `border-radius`, o resultado deve preservar uma percepção arredondada evidente. Em controles compactos e interativos, o formato `pill` deve ser preferido quando compatível com a semântica e a ergonomia do componente.

Sugestão inicial de escala:

```css
@theme static {
    --radius-xs: 8px;
    --radius-sm: 12px;
    --radius-md: 16px;
    --radius-lg: 20px;
    --radius-xl: 24px;
    --radius-full: 9999px;
}
```

Aplicações sugeridas:

```text
8px    → pequenos elementos internos e superfícies compactas
12px   → superfícies compactas auxiliares, valores copiáveis e pequenos agrupamentos
16px   → cards, dropdowns compactos e componentes padrão
20px   → popovers e superfícies elevadas intermediárias
24px   → modais, toasts e grandes superfícies
9999px → inputs visíveis, selects, botões, badges, chips, filtros, tabs e itens de navegação pill
```

O formato `pill` é obrigatório para inputs visíveis nesta variante e é a característica visual preferencial para elementos de ação e seleção. Componentes de grande superfície, como cards e modais, devem usar radius alto sem distorcer sua geometria ou comprometer a densidade da interface.

---

## 12. Sombras

Sombras devem ser discretas.

A interface não deve depender de sombras fortes para estabelecer hierarquia.

Sugestão:

```css
@theme static {
    --shadow-xs:
        0 1px 2px rgb(0 30 43 / 0.04);

    --shadow-sm:
        0 1px 2px rgb(0 30 43 / 0.05),
        0 3px 8px rgb(0 30 43 / 0.04);

    --shadow-md:
        0 4px 16px rgb(0 30 43 / 0.08);

    --shadow-lg:
        0 10px 30px rgb(0 30 43 / 0.10);
}
```

Uso:

```text
shadow-xs → inputs, selects e pequenos controles elevados
shadow-sm → cards e pequenos elementos internos que exigem separação
shadow-md → toasts
shadow-lg → modais, dropdowns e popovers
```

---

## 13. Bordas

Os elementos e componentes não devem possuir bordas por padrão. **Inputs visíveis que precisam de affordance de campo usam borda neutra explícita**, enquanto controles com contrato visual próprio seguem sua semântica: o `Toggle` usa `border-soft` no estado inativo e o `Slider` permanece explicitamente sem borda. Para os demais componentes, a separação visual deve seguir, preferencialmente, esta ordem:

```text
1. Espaçamento;
2. Contraste entre superfícies;
3. Agrupamento e composição de layout;
4. Elevação / sombra;
5. Borda, somente quando os mecanismos anteriores forem insuficientes.
```

Focus rings, outlines de acessibilidade e indicadores equivalentes de foco por teclado **não são considerados bordas decorativas**. Eles devem ser preservados sempre que necessários para acessibilidade, percepção de foco e navegação por teclado.

Bordas devem ser utilizadas apenas quando estritamente necessárias, por exemplo para:

- Tornar um campo ou região perceptível quando o fundo não oferecer contraste suficiente;
- Representar estados de foco, erro ou seleção que exijam reforço visual;
- Separar dados densos quando outras estratégias prejudicarem a leitura;
- Atender requisitos de acessibilidade ou clareza operacional.

Quando uma borda for necessária, evitar preto ou cinza excessivamente escuro e preferir os tokens neutros do sistema.

Exemplo:

```css
@theme static {
    --color-border: #d9dfd5;
    --color-border-soft: #e8ece5;
    --color-border-strong: #bcc7c2;
}
```

Os tokens de borda devem permanecer disponíveis para exceções. Seu uso deve ser explícito e justificado no componente; não aplicar `border` automaticamente em cards, tabelas ou badges.

Exceções atualmente implementadas incluem inputs e selects, trilha/thumb inativos do `Toggle` com `border-soft`, variante `outline` de `Button`, divisor estrutural do `Sidebar`, dropzone/previews do `ImageUpload` e popover do `DateTimePicker`. O `Slider` é uma exceção inversa: neutraliza a aparência nativa e mantém track/thumb sem borda. A variante `outline` deve consumir `border` / `border-strong`, e não `secondary`, para preservar contraste em ambos os temas.

---

## 14. Espaçamento

O design system deve trabalhar com uma escala consistente de espaçamento.

Uma base de `4px` é recomendada.

```css
@theme static {
    --spacing-1: 4px;
    --spacing-2: 8px;
    --spacing-3: 12px;
    --spacing-4: 16px;
    --spacing-5: 20px;
    --spacing-6: 24px;
    --spacing-8: 32px;
    --spacing-10: 40px;
    --spacing-12: 48px;
    --spacing-16: 64px;
}
```

Isso deve orientar:

- Padding;
- Margin;
- Gaps;
- Grids;
- Seções;
- Formulários;
- Cards;
- Modais;

Valores arbitrários devem ser evitados sempre que possível.

---

## 15. Botões

Botões devem ser implementados como um componente React reutilizável `Button`, estilizado com Tailwind CSS.

O CTA principal deve utilizar o verde de marca.

A variante `primary` deve corresponder semanticamente a:

```text
Background → #00ed64 / token brand-accent
Text       → #001e2b / token primary
Radius     → pill / token radius-full
Font       → `font-body` do preset ativo
Weight     → 600
```

Hover de referência:

```text
#00d95b / token accent-soft
```

A API do componente deve prever ao menos:

```text
primary
secondary
outline
ghost
danger
```

### Uso da variante `ghost`

A variante `ghost` deve ser utilizada quando a ação precisa permanecer disponível sem adicionar uma nova superfície sólida ou competir com ações primárias.

Comportamento de referência:

```text
Default → fundo transparente
Hover   → cor secundária com baixa opacidade; em superfícies escuras, usar uma sobreposição clara sutil quando a cor secundária se confundir com a própria `surface`
Active  → reforço sutil da mesma família cromática
Texto   → text-primary / text-secondary conforme o contexto
```

Referência Tailwind:

```jsx
className="bg-transparent hover:bg-secondary/7"
```

O mesmo princípio deve ser reutilizado em itens de navegação não selecionados, menus e controles equivalentes. Em especial, itens não ativos do `Sidebar` devem usar comportamento `ghost` no hover, evitando fundo branco sólido. No tema escuro, como o próprio `Sidebar` já usa `background`, o hover deve usar `surface` para preservar o contraste contextual entre `background` e `surface` empregado pelas Tabs.

Exemplo conceitual:

```jsx
<Button variant="primary">Continuar</Button>
<Button variant="outline">Cancelar</Button>
<Button variant="danger">Excluir</Button>
```

O componente preserva `type`, `disabled`, atributos `aria-*` e foco por teclado. A implementação atual não expõe uma prop dedicada de `loading`; esse estado deve ser composto pelo consumidor até que uma API explícita seja adicionada.

As variantes devem encapsular as combinações recorrentes de utilities Tailwind; as telas não devem reconstruir cada variante manualmente.

Botões não devem possuir sombras muito evidentes.

Uma sombra leve pode ser aplicada ao CTA principal apenas quando houver necessidade de maior hierarquia.

---

## 16. Inputs e formulários

`Input` é o primitive reutilizável de campo textual da implementação atual. Não existe um componente `Select` standalone exportado nesta branch; o único `select` visível está encapsulado em `Pagination`.

Características:

- Fundo usando o token `surface` (`#ffffff` no tema claro e `#023430` no tema escuro);
- Borda de `1px` por padrão usando `border` (`#d9dfd5` no tema claro), com reforço visual em hover, focus e erro;
- Formato `pill` obrigatório, usando `radius-full / 9999px`;
- Tipografia de interface por `font-body`;
- Boa área clicável;
- Estados claros de focus, erro e disabled;
- Associação acessível entre label, controle, ajuda e mensagem de erro.

Exemplo conceitual:

```jsx
<Input
    id="email"
    label="E-mail"
    type="email"
    error={error}
/>
```

O foco dos inputs utiliza `#00ed64` / token `accent` em ambos os temas, com `ring` perceptível. A borda deve permanecer visível em todos os estados e trabalhar em conjunto com o `ring` acessível. O focus ring global também deve derivar diretamente de `accent`, sem hardcode específico por tema.

Não criar classes CSS paralelas `.input`, `.select`, `.field` quando a mesma decisão puder ser encapsulada pelo componente React e pelas utilities Tailwind. Se um `Select` standalone for necessário futuramente, ele deve ser criado como primitive próprio e seguir o mesmo contrato pill/borda/foco.

### 16.1. Barras de busca e controles semelhantes

Todos os inputs visíveis da variante devem utilizar formato `pill`, incluindo campos de login, busca, texto, data/hora e demais entradas equivalentes. Barras de busca, filtros compactos e controles de consulta seguem a mesma regra.

Referência:

```text
Radius → radius-full / 9999px
Altura → confortável para interação, preferencialmente 48px ou superior em busca global
Fundo  → surface
Borda  → `1px` usando o token `border`
Foco   → ring acessível
```

Exemplo conceitual:

```jsx
<div className="flex items-center rounded-full bg-surface shadow-xs">
    <Search aria-hidden="true" />
    <input
        type="search"
        className="min-h-12 flex-1 rounded-full bg-transparent px-4"
    />
    <button type="button" aria-label="Limpar busca">
        <X aria-hidden="true" />
    </button>
</div>
```

Quando houver texto digitado, a barra de busca deve disponibilizar uma ação de limpeza alinhada à direita com ícone `X` do Lucide. Essa ação deve limpar o valor sem prejudicar a continuidade da interação; quando apropriado, o foco deve permanecer no campo.

O formato `pill` é obrigatório para inputs visíveis e pode ser reutilizado em componentes semanticamente semelhantes, como filtros rápidos, seletores compactos, chips de consulta e controles de pesquisa. Inputs técnicos invisíveis, como `input[type="file"]` com `sr-only`, não possuem impacto visual, mas devem permanecer compatíveis com o mesmo contrato quando estilizados.


### 16.2. Toggle

O Design System deve disponibilizar um componente React reutilizável `Toggle` para preferências booleanas.

Regras:

- Usar `role="switch"` e `aria-checked`;
- Área clicável deve incluir controle e rótulo;
- Estado ativo utiliza `accent` (`#00ed64`) nos temas claro e escuro;
- Estado inativo utiliza trilha neutra e borda semântica `border-soft`;
- O thumb deve permanecer centralizado verticalmente dentro da trilha em todos os estados, preferencialmente por posicionamento geométrico (`top: 50%` + transformação vertical), sem depender de offset fixo;
- No estado inativo, o thumb deve permanecer claramente visível, usando `surface`, borda `border-soft` e sombra discreta; não deve se confundir com a trilha;
- A mesma regra `border-soft` deve valer nos temas claro e escuro, deixando a custom property resolver a intensidade apropriada;
- Deve oferecer estados `hover`, `focus` e `disabled`;
- Rótulo e descrição devem permanecer independentes da geometria do switch.

### 16.3. Slider

O componente `Slider` representa seleção numérica contínua ou por passos.

Deve oferecer:

- `min`, `max`, `step`, `value` e `defaultValue`;
- Valor atual visível;
- Limites mínimo e máximo legíveis;
- Cor de acento derivada do token `accent` (`#00ed64`) nos temas claro e escuro;
- O controle deve neutralizar a aparência nativa (`appearance: none`) e estilizar track/progress/thumb de forma explícita; track e thumb não possuem borda em WebKit/Blink nem Firefox;
- Geometria do Slider deve reutilizar `spacing`, `radius-full` e `shadow-xs`, enquanto progresso e trilha usam `accent` e `border-soft` respectivamente;
- Navegação nativa por teclado;
- Possibilidade de unidade/sufixo, como `%` ou `dias`.

### 16.4. Input de data e hora

O componente `DateTimePicker` deve manter a aparência de **input compacto** e abrir um **popover customizado de calendário** ao acionar o ícone de calendário ou o próprio campo.

O popover deve seguir uma composição moderna semelhante a um date picker dedicado, evitando a aparência padrão do seletor nativo do navegador.

Diretrizes:

- Campo fechado com label, borda neutra, valor formatado e ícone de calendário à direita;
- Ícones sobre fundos translúcidos de `accent` devem usar `accent-contrast`, evitando `text-accent` sobre a mesma família cromática;
- Valor visível no formato brasileiro `dd/mm/aaaa HH:mm`;
- `locale` e `timeZone` devem ser parametrizáveis; os defaults da demo são `pt-BR` e `America/Fortaleza`;
- A identificação da data atual e o cálculo executado por `Agora` devem usar o `timeZone` configurado, independentemente do timezone do navegador;
- Popover com cabeçalho de mês/ano em português e navegação por mês anterior/próximo;
- Grade de sete colunas com dias da semana em português;
- Dias de meses adjacentes podem permanecer visíveis com contraste reduzido;
- Dia selecionado usa `accent`; o dia atual deve permanecer identificável quando não selecionado;
- Respeitar limites `min` e `max`, desabilitando datas fora do intervalo;
- Incluir seletor de horário em formato de 24 horas dentro do próprio popover;
- O indicador nativo do navegador no `input[type="time"]` deve permanecer oculto; a interface deve exibir somente o ícone de relógio controlado pelo próprio `DateTimePicker`;
- Exibir ações `Agora` e `Limpar` na base do popover;
- `Agora` deve definir simultaneamente a data atual e o horário atual calculados no `timeZone` configurado;
- `Limpar` remove data e horário;
- O popover deve fechar por clique/toque em qualquer área externa ao componente ou pela tecla `Escape`; o listener de interação externa deve ser robusto mesmo quando outros elementos interrompem propagação de eventos;
- O gatilho deve usar `aria-haspopup="dialog"` e `aria-expanded`;
- O popover deve usar semântica `role="dialog"`;
- O valor emitido por `onChange` deve permanecer no formato técnico `YYYY-MM-DDTHH:mm`;
- Não utilizar o popup visual nativo de `datetime-local`, pois o calendário expandido faz parte do próprio Design System.

### 16.5. Paginação

O componente `Pagination` deve oferecer navegação clara para coleções paginadas, mantendo baixa carga visual e linguagem coerente com a referência adotada.

Diretrizes:

- A página ativa deve usar formato circular e contraste forte;
- No tema claro, a página ativa utiliza `selection` (`#023430`) com texto `#ffffff`;
- No tema escuro, a página ativa utiliza `selection`/`accent` (`#00ed64`) com texto `#001e2b`;
- Exibir ações `Anterior` e `Próximo` em capitalização normal, sem `uppercase`, acompanhadas respectivamente pelos ícones Lucide `MoveLeft` e `MoveRight`;
- Desabilitar navegação anterior na primeira página e próxima na última;
- Quando houver muitas páginas, utilizar elipses para reduzir ruído sem ocultar a primeira e a última página;
- Exibir o intervalo atual e o total, por exemplo: `1–25 de 248 itens`;
- Disponibilizar controle explícito de itens por página;
- O seletor de quantidade deve usar `appearance-none` e um `ChevronDown` Lucide posicionado internamente com respiro suficiente da borda direita; não utilizar o indicador nativo do `select`;
- Opções padrão recomendadas: `10`, `25`, `50` e `100`;
- Alterar a quantidade por página deve retornar à página `1`;
- Calcular automaticamente o total de páginas a partir de `totalItems / pageSize`;
- O componente deve oferecer estado controlado e não controlado para página e quantidade por página;
- Props mínimas: `totalItems`, `page`, `defaultPage`, `pageSize`, `defaultPageSize`, `pageSizeOptions`, `onPageChange` e `onPageSizeChange`;
- Utilizar `nav aria-label="Paginação"`, `aria-current="page"` e labels descritivos nos controles;
- Em telas menores, permitir quebra responsiva sem perder acesso aos controles de total ou quantidade por página.

### 16.6. Upload de imagens

O componente `ImageUpload` deve oferecer seleção múltipla de imagens por **clique** e **drag & drop**, seguindo a linguagem visual de uma dropzone ampla, simples e com baixo ruído.

Diretrizes visuais:

- Área principal com borda tracejada, radius coerente com os demais componentes e superfície neutra;
- Ícone Lucide `ImagePlus` centralizado acima do texto;
- Texto principal: `Arraste suas imagens aqui ou selecione`;
- Texto auxiliar deve informar formatos e limites;
- Hover e drag-over usam `accent` de forma sutil, sem preencher a área com cor saturada;
- Durante drag-over, ícones sobre fundo derivado de `accent` devem usar `accent-contrast` para preservar legibilidade nos dois temas;
- Quando o limite for atingido, a área deve comunicar estado indisponível sem desaparecer.

Regras funcionais padrão:

- Formatos aceitos: JPEG, PNG e WebP;
- Máximo de `5` imagens;
- Máximo de `5 MB` por arquivo;
- Permitir seleção múltipla;
- Rejeitar formatos não suportados;
- Rejeitar arquivos acima do limite;
- Evitar inclusão duplicada do mesmo arquivo;
- Exibir uma mensagem objetiva de validação quando houver rejeição;
- `acceptedTypes` deve alimentar tanto a validação quanto o atributo nativo `accept` do input;
- Expor callback `onFilesChange` com a lista atual de `File`;
- A demo não realiza upload para backend; apenas gerencia seleção local.

Previews:

- Após a seleção, exibir miniaturas responsivas;
- Cada miniatura deve mostrar nome e tamanho do arquivo;
- Permitir remoção individual;
- Revogar URLs criadas com `URL.createObjectURL` ao remover itens ou desmontar o componente para evitar vazamento de memória.

Acessibilidade:

- A dropzone deve ser acionável por teclado com `Enter` e `Space`;
- O input de arquivo pode permanecer visualmente oculto, mas deve possuir label acessível;
- Ações de remoção devem usar `aria-label` com o nome do arquivo.


### Footer institucional

O componente reutilizável `Footer` recebe conteúdo institucional e links por props; dados concretos da Cookies Tecnologia ficam na camada de demo.

O footer da aplicação autenticada deve:

- ser visualmente mais alto que a versão compacta original, com respiro vertical generoso;
- ser separado do conteúdo por uma linha horizontal no topo usando o token `border`;
- exibir à esquerda o logo recebido por `logoSrc`/`logoAlt`; a demo reutiliza `src/assets/logo.svg`, mantendo o componente independente do asset concreto;
- exibir a versão sem `font-mono` e sem bloco `code` de paleta;
- oferecer botões somente com ícones para LinkedIn, Instagram, site oficial, e-mail e WhatsApp;
- fornecer `aria-label` e `title` descritivos em todos os links de ícone;
- usar Lucide como sistema principal e MingCute Core Regular para os ícones sociais de marca ausentes no Lucide;
- exibir `© 2026 Cookies Tecnologia` imediatamente abaixo do nome da empresa e posicionar os botões sociais abaixo desse copyright;
- alinhar à direita, em desktop, o bloco técnico `Design System Demo · React + Tailwind CSS · Lucide + MingCute` e a versão;
- fazer o hover dos botões sociais consumir `selection` + `selection-contrast`, exatamente como Tabs e demais estados selecionados equivalentes.

### 16.7. Tela de login

A variante `mongodb` utiliza `src/demo/LoginScreen.jsx` como **primeira tela obrigatória da experiência**. A aplicação demo (sidebar, header, tabs e conteúdo operacional) só deve ser renderizada após autenticação bem-sucedida.

Estrutura visual:

- O login deve ocupar integralmente o viewport: largura `100%` e altura mínima `100dvh`;
- O campo `Usuário` deve receber foco automático quando a tela de login for renderizada;
- Não deve existir wrapper externo com `max-width`, padding de página, borda, sombra ou radius envolvendo a tela inteira;
- Em desktop, o layout utiliza duas áreas lado a lado ocupando toda a largura e altura disponível;
- Em telas menores, as áreas podem empilhar verticalmente preservando a rolagem natural;
- Área visual esquerda escura usando `login-panel-gradient`, composta por `primary`, `secondary`, `dark-background` e `dark-accent` derivados da própria paleta;
- Formulário em `surface`;
- A tela de login utiliza uma escala tipográfica maior do que a interface operacional: headings, textos auxiliares, labels, inputs, toggle, link auxiliar e CTA devem priorizar legibilidade e presença visual sem alterar a escala do restante da aplicação;
- `Input` usa `size="lg"` neste contexto; o Toggle `Manter conectado` usa `size="md"` e `fullWidth={false}`, consumindo `text-sm` e largura intrínseca sem valor arbitrário;
- Inputs com borda explícita;
- CTA principal em `brand-accent` (`#00ed64`), por meio de `Button.primary`;
- Mensagem de erro persistente junto ao campo de senha;
- O Toggle `Manter conectado` é reutilizado visualmente neste formulário, mas na implementação atual seu estado não está conectado à política de persistência; ele funciona como demonstração do primitive;
- O formulário não deve exibir um bloco com as credenciais demonstrativas;
- Não utilizar badge textual `Acesso seguro` acima do título do formulário;
- Não exibir marca, nome `Cookies Tecnologia` ou logo institucional na tela de login;
- O gradiente do painel esquerdo é centralizado em `--gradient-login-panel` dentro de `src/index.css`, não usa asset de imagem e não duplica hex no componente;
- Após credenciais válidas, `LoginScreen` deve entregar o controle ao `App`, que então renderiza a aplicação demo;
- Na implementação atual, toda autenticação demonstrativa válida é persistida em `localStorage` para sobreviver a refresh da página, independentemente do estado do Toggle `Manter conectado`;
- A tela de login só deve voltar a ser exibida após logout explícito pelo botão `Sair`, que remove o estado persistido e encerra a sessão demonstrativa;
- O login não deve existir como aba dentro da aplicação autenticada.

Credenciais internas da demonstração:

```text
Usuário: demo
Senha:   demo
```

As credenciais são conhecidas para teste, mas **não devem ser exibidas visualmente na própria tela de login**.

Essas credenciais pertencem **somente ao demo visual**. Elas não representam política de autenticação, armazenamento de senha, sessão ou segurança de uma aplicação de produção.

---

## 17. Estados e feedback

Cada interação deve comunicar claramente seu estado.

O sistema deve prever:

```text
Default
Hover
Focus
Active
Selected
Disabled
Loading
Success
Warning
Error
```

O acento principal e o acento de marca não devem substituir automaticamente todas as cores semânticas.

Por exemplo, erro deve utilizar uma cor apropriada para erro e não uma variação arbitrária da identidade.

### 17.1. Toasts

O Design System deve disponibilizar um componente React reutilizável `Toast` para feedback transitório de ações e eventos do sistema.

Variantes semânticas mínimas:

```text
success
info
warning
error
```

Cada variante deve combinar:

- Ícone Lucide coerente com o estado;
- Título curto;
- Mensagem objetiva;
- Cor semântica própria;
- Ação explícita de fechamento;
- Auto-dismiss quando o contexto permitir;
- Posicionamento consistente, preferencialmente em overlay sem deslocar o layout principal.

Referência de comportamento:

```text
Success / Info
→ role="status"
→ aria-live="polite"

Warning / Error
→ role="alert"
→ aria-live="assertive"
```

O tempo de exibição automático da implementação atual é de `5s`. O toast deve exibir uma barra de progresso horizontal sincronizada com esse tempo, iniciando cheia e diminuindo da direita para a esquerda até o auto-dismiss. O valor deve ter uma única fonte em `TOAST_DURATION_MS`; a animação recebe a duração pelo componente, sem repetir `5s` no CSS.

Toasts não devem substituir mensagens persistentes de validação de formulário, alerts críticos ou feedback que precise permanecer visível até resolução do usuário.

A implementação atual mantém **um toast visível por vez** no estado de `App.jsx`. Empilhamento de múltiplos toasts não está implementado e deve ser tratado como evolução futura, não como capacidade atual.

---

## 18. Navegação

Em aplicações com navegação lateral, a navegação principal deve combinar `Sidebar` e área de conteúdo com hierarquia clara e baixo ruído visual.

A configuração validada para o `Sidebar` é clara e integrada ao restante da página:

```text
Sidebar:
#fafafa / token background

Separação do conteúdo:
divisor vertical de 1px usando token neutro de borda

Item normal:
texto primário/ secundário sobre fundo transparente

Item hover:
comportamento ghost
background secundário com baixa opacidade
referência: hover:bg-secondary/7

Item ativo:
#023430 / token secondary

Texto do item ativo:
#FFFFFF

Indicador lateral adicional:
não utilizar
```

A seleção deve ser comunicada pelo próprio fundo secundário do item ativo, sem barra vertical ou marcador redundante.

A área de navegação deve suportar crescimento do número de itens. Quando o conteúdo ultrapassar a altura disponível:

- Manter identidade/cabeçalho do sidebar fixos quando aplicável;
- Manter bloco de perfil/ações de rodapé estável quando aplicável;
- Tornar a lista de navegação rolável com `overflow-y-auto`;
- Evitar que a rolagem interna desloque elementos estruturais que precisam permanecer disponíveis.

O `Sidebar` deve usar a mesma cor de fundo da página para integração visual. O divisor vertical fornece separação suficiente sem criar uma superfície concorrente. Sua largura estrutural deve vir de `--spacing-sidebar`, consumida tanto pelo componente quanto pelo offset do shell. Ícones dos itens devem herdar `currentColor` do próprio item, mantendo exatamente a mesma cor do texto em estados ativo, inativo, hover e nos dois temas.

Na implementação atual, o `Sidebar` recebe `brand`, `sections`, `activeItemId`, `onItemSelect`, `user`, `mobileOpen`, `onClose` e `onLogout`. Os dados concretos da demo ficam em `src/demo/demoData.js`.

### 18.1. Breadcrumbs

Breadcrumbs devem ser utilizados para comunicar contexto e hierarquia de navegação em páginas internas.

A representação pode usar itens arredondados/chips, coerentes com a linguagem `pill`, desde que a hierarquia continue fácil de interpretar.

Uso atual:

```jsx
<Breadcrumbs items={items} />
```

O componente recebe uma coleção `items` e decide semanticamente entre link, ação expansível e item atual. O caminho concreto `Workspace → Visão geral` pertence à configuração da demo, não ao primitive.

Diretrizes:

- Usar Lucide para ícones;
- Separadores discretos, como `ChevronRight`;
- Item atual sem link e visualmente destacado;
- Evitar excesso de níveis;
- Preservar leitura por tecnologias assistivas com `aria-label` e semântica apropriada.

---

## 19. Tabelas e interfaces densas

`Table.jsx` preserva semântica nativa de `table`, `thead`, `tbody`, `th` e `td` e recebe `columns`, `rows`, `getRowKey` e `className`. Renderizações de domínio ficam nas colunas por meio de `render`; a tabela de projetos da demo é composta em `src/demo/ProjectTable.jsx`.

Em aplicações orientadas a dados e operações, grande parte da experiência pode envolver:

- Tabelas;
- Dashboards;
- Filtros;
- Listas;
- Relatórios;
- Painéis administrativos;

Esses componentes devem privilegiar densidade controlada.

Evitar:

- Espaçamentos excessivos;
- Cards para todas as informações;
- Grandes sombras;
- Separadores visualmente pesados;

Tabelas devem utilizar principalmente:

- Backgrounds claros;
- Separação por espaçamento, contraste de superfície ou zebra striping; bordas suaves apenas quando estritamente necessárias;
- Tipografia de interface por `font-body`;
- Cabeçalhos discretos;
- Status visualmente claros;

---

## 20. Dados copiáveis

Identificadores, tokens e códigos devem possuir um padrão consistente.

Exemplo:

O padrão deve ser encapsulado em um componente React como `CopyableValue`, usando Tailwind CSS e `font-mono`.

Exemplo conceitual:

```jsx
<CopyableValue value="AH-VWFXR1XZN5" />
```

O componente deve combinar os tokens equivalentes a fundo `#fafafa`, texto `#001e2b`, radius arredondado (preferencialmente `12px` ou superior), tipografia monoespaçada e ação explícita de copiar quando aplicável. Pode manter o comportamento específico já validado para dados copiáveis; borda não deve ser inferida por pertencer a um controle — cada primitive segue seu contrato semântico.

Quando adequado, o componente deve incluir uma ação explícita de copiar.

---

## 21. Barras de rolagem

As barras de rolagem do navegador e de regiões internas roláveis devem seguir uma aparência discreta, moderna e limpa.

Diretrizes:

- Track transparente ou visualmente neutro;
- Thumb fino;
- Thumb com radius alto;
- Contraste suficiente sem competir com o conteúdo;
- Hover do thumb levemente mais evidente;
- Mesma linguagem aplicada ao scroll global, sidebar, tabelas e outras regiões com overflow.

Exemplo conceitual:

```css
* {
    scrollbar-width: thin;
    scrollbar-color: rgb(76 92 89 / 0.28) transparent;
}

*::-webkit-scrollbar {
    width: 10px;
    height: 10px;
}

*::-webkit-scrollbar-track {
    background: transparent;
}

*::-webkit-scrollbar-thumb {
    min-height: 36px;
    border: 3px solid transparent;
    border-radius: 9999px;
    background: rgb(76 92 89 / 0.28);
    background-clip: content-box;
}

*::-webkit-scrollbar-thumb:hover {
    border-width: 2px;
    background: rgb(76 92 89 / 0.45);
    background-clip: content-box;
}

[data-theme="dark"] * {
    scrollbar-color: rgb(188 199 194 / 0.28) transparent;
}

[data-theme="dark"] *::-webkit-scrollbar-thumb {
    background: rgb(188 199 194 / 0.28);
    background-clip: content-box;
}

[data-theme="dark"] *::-webkit-scrollbar-thumb:hover {
    background: rgb(188 199 194 / 0.46);
    background-clip: content-box;
}
```

A customização deve permanecer sutil. Não usar scrollbars decorativas, largas ou com cores saturadas.

---

## 22. Animações e transições

A plataforma deve utilizar microinterações discretas.

Duração recomendada:

```text
100–150ms → hover
150–200ms → componentes
200–300ms → modais, drawers e overlays
```

As animações devem reforçar continuidade e feedback.

Evitar movimentos puramente decorativos em áreas operacionais.

---

## 23. Ícones

O sistema oficial de ícones da plataforma é **Lucide**, usando como referência o catálogo em https://lucide.dev/icons/. Para ícones de marca ausentes no Lucide, a demo pode usar MingCute Core Regular como fonte complementar.

A implementação **atual desta demo** é autocontida: `src/components/Icon.jsx` mantém localmente apenas os SVG nodes Lucide utilizados pelo projeto, enquanto `src/components/SocialIcon.jsx` mantém o subset MingCute Core Regular usado no footer. Não há dependência React de bibliotecas de ícones em `package.json` ou `package-lock.json`.

Exemplo atual:

```jsx
import { Icon } from './components/index.js'

<Icon name="search" />
```

Em um produto que já utilize dependências de ícones, `lucide-react` continua sendo a integração recomendada por ergonomia e tree shaking, mas essa é uma orientação de adoção futura — não a implementação presente desta branch.

Os componentes devem reutilizar exclusivamente a linguagem visual Lucide, salvo quando um ícone específico de marca ou domínio não existir no conjunto.

Os ícones devem possuir linguagem visual consistente.

Preferir:

- Traço uniforme;
- Geometria simples;
- Poucos detalhes;
- Tamanho padronizado;

Escala sugerida:

```text
16px → ações auxiliares
20px → interface padrão
24px → navegação
32px+ → estados vazios e destaques
```

O verde `#00ed64` deve ser preferido para destaque de marca em ícones; `#00d95b` pode reforçar hover/active sem abandonar a mesma família cromática. Ícones Lucide devem respeitar espessura e tamanho consistentes entre contextos equivalentes; o primitive `Icon` usa `strokeWidth=1` como padrão e permite sobrescrita explícita pela prop `strokeWidth`.

---

## 24. Densidade visual

Uma interface de aplicação precisa equilibrar conforto e produtividade.

O design não deve utilizar espaçamento excessivo típico de landing pages dentro de áreas operacionais.

Deve haver diferença entre:

```text
Marketing / Landing pages
    → mais espaço
    → maior escala tipográfica
    → composição editorial

Aplicação / Dashboard
    → maior densidade
    → componentes compactos
    → foco em produtividade
```

A identidade permanece a mesma, mas a densidade deve se adaptar ao contexto.

---

## 25. Responsividade

O design system deve nascer responsivo.

Os componentes não devem depender exclusivamente de uma versão desktop.

Prioridades:

- Sidebar adaptável;
- Tabelas responsivas;
- Drawers;
- Formulários fluidos;
- Cards reorganizáveis;
- Grids adaptativos;
- Targets de toque adequados;

Breakpoints devem ser definidos/centralizados no tema Tailwind quando a versão utilizada suportar customização por theme variables e aplicados de forma consistente pelas variantes responsivas (`sm:`, `md:`, `lg:` etc.). Não espalhar media queries arbitrárias quando utilities responsivas forem suficientes.

---

## 26. Princípio de consistência

Um mesmo significado deve possuir sempre a mesma representação.

Exemplos:

- Verde `#00ed64` → ação primária, acento e destaque de marca;
- Verde escuro `#023430` → profundidade e seleção no tema claro;
- `font-mono` → informação técnica, independentemente do preset;
- Vermelho → erro ou ação destrutiva;
- `font-heading` → hierarquia editorial;
- `font-body` → interface;
- Lucide → sistema oficial de ícones; nesta demo, via subset local em `Icon.jsx`;
- Superfície branca → camada de conteúdo;
- Ausência de borda → padrão estrutural geral; inputs visíveis usam borda neutra explícita quando precisam de affordance de campo, `Toggle` inativo usa `border-soft` e `Slider` permanece borderless;
- Focus ring / outline acessível → indicador de interação, não borda decorativa;
- Radius alto / pill → linguagem geométrica preferencial;
- Ghost → hover/ações discretas sem criar superfície sólida concorrente;
- Inputs, busca e filtros compactos → formato pill obrigatório;
- Toast → feedback transitório semântico de sucesso, informação, aviso e erro;
- ThemeSelector → escolha global entre claro, escuro e sistema;
- TypographySelector → escolha global e persistida entre os presets tipográficos `Ubuntu` e `Montserrat`;
- Tema escuro → reutilização dos mesmos tokens de marca com surfaces e textos semanticamente invertidos;
- Scrollbar clean → suporte de navegação discreto e não decorativo;
- Sombra → mudança de elevação;

A consistência semântica é mais importante do que variações decorativas.

Estados selecionados equivalentes devem consumir `selection` / `selection-contrast`, permitindo que claro e escuro mudem de valor sem alterar a estrutura dos componentes.

---

## 27. Design tokens fundamentais

A implementação deve consolidar os fundamentos no tema CSS-first do Tailwind CSS.

Exemplo inicial:

```css
@import "tailwindcss";

@theme static {
    /* Brand */
    --color-primary: #001e2b;
    --color-secondary: #023430;
    --color-accent: #00ed64;
    --color-accent-contrast: #001e2b;
    --color-brand-accent: #00ed64;
    --color-accent-soft: #00d95b;

    /* Surfaces */
    --color-background: #fafafa;
    --color-surface: #ffffff;

    /* Text */
    --color-text-primary: #001e2b;
    --color-text-secondary: #4c5c59;
    --color-text-muted: #72807d;

    /* Links */
    --color-link: #023430;
    --color-link-hover: #00d95b;

    /* Borders */
    --color-border: #d9dfd5;
    --color-border-soft: #e8ece5;
    --color-border-strong: #bcc7c2;

    /* Typography — default Ubuntu; data-typography may override at runtime */
    --font-heading: "Ubuntu", sans-serif;
    --font-body: "Ubuntu Sans", sans-serif;
    --font-mono: "Ubuntu Sans Mono", monospace;

    /* Type scale */
    --text-xs: 0.875rem;               /* 14px */
    --text-xs--line-height: 1.25rem;     /* 20px */
    --text-sm: 1rem;                     /* 16px */
    --text-sm--line-height: 1.5rem;      /* 24px */
    --text-base: 1.125rem;               /* 18px */
    --text-base--line-height: 1.75rem;   /* 28px */
    --text-lg: 1.25rem;                  /* 20px */
    --text-lg--line-height: 1.875rem;    /* 30px */
    --text-xl: 1.5rem;                   /* 24px */
    --text-xl--line-height: 2rem;        /* 32px */
    --text-2xl: 1.75rem;                 /* 28px */
    --text-2xl--line-height: 2.25rem;    /* 36px */
    --text-3xl: 2.125rem;                /* 34px */
    --text-3xl--line-height: 2.625rem;   /* 42px */

    /* Radius */
    --radius-xs: 8px;
    --radius-sm: 12px;
    --radius-md: 16px;
    --radius-lg: 20px;
    --radius-xl: 24px;
    --radius-full: 9999px;

    /* Spacing */
    --spacing-1: 4px;
    --spacing-2: 8px;
    --spacing-3: 12px;
    --spacing-4: 16px;
    --spacing-5: 20px;
    --spacing-6: 24px;
    --spacing-8: 32px;
    --spacing-10: 40px;
    --spacing-12: 48px;
    --spacing-16: 64px;

    /* Shadows */
    --shadow-xs:
        0 1px 2px rgb(0 30 43 / 0.04);

    --shadow-sm:
        0 1px 2px rgb(0 30 43 / 0.05),
        0 3px 8px rgb(0 30 43 / 0.04);

    --shadow-md:
        0 4px 16px rgb(0 30 43 / 0.08);

    --shadow-lg:
        0 10px 30px rgb(0 30 43 / 0.10);
}
```

A nomenclatura final deve respeitar os namespaces suportados pela versão instalada do Tailwind e produzir utilities previsíveis.

Os componentes React devem consumir esses tokens por utilities Tailwind, evitando valores arbitrários repetidos.

Valores que não devam gerar utilities podem permanecer como CSS custom properties comuns fora de `@theme`.

Valores compartilhados que afetam múltiplas camadas não devem ser repetidos: a largura da Sidebar usa `--spacing-sidebar`; a duração padrão do Toast é exposta por `TOAST_DURATION_MS` e aplicada também à animação visual; estilos semânticos de feedback são centralizados em `semanticStyles.js`.

### 27.1. Organização para reutilização

A separação de responsabilidades é obrigatória:

```text
src/components/
→ primitives e componentes reutilizáveis
→ API pública local por src/components/index.js

src/demo/
→ telas, painéis e composições desta demonstração
→ exemplos de integração, não primitives

src/App.jsx
→ orquestra autenticação, shell da aplicação e troca de painéis

index.html + TypographySelector
→ restauram e alteram o preset tipográfico por `data-typography`
```

Outro projeto deve conseguir localizar um componente pelo nome do arquivo e importá-lo pelo barrel file:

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

Ao copiar componentes para outro projeto, copiar também os componentes dos quais eles dependem e os tokens/utilities usados em `src/index.css`.

### 27.2. Catálogo oficial de componentes

| Componente | Arquivo | Finalidade | Props/estados principais | Dependências internas | Uso mínimo |
| --- | --- | --- | --- | --- | --- |
| `Badge` | `src/components/Badge.jsx` | Status e rótulos compactos | `tone`, `children`; tons semânticos | Tailwind/tokens | `<Badge tone="success">Ativo</Badge>` |
| `Breadcrumbs` | `src/components/Breadcrumbs.jsx` | Contexto hierárquico reutilizável | `items` com `label`, `href`, `icon`, `current`, `expandable`, `onClick` | `Icon` | `<Breadcrumbs items={items} />` |
| `Button` | `src/components/Button.jsx` | Ações primárias e secundárias | `variant`, `size`, `className`, props nativas | Tailwind/tokens | `<Button variant="primary">Salvar</Button>` |
| `Card` / `CardHeader` | `src/components/Card.jsx` | Superfície e cabeçalho de conteúdo | `children`, `className`; `eyebrow`, `title`, `description`, `action` | Tailwind/tokens | `<Card><CardHeader title="Título" /></Card>` |
| `CopyableValue` | `src/components/CopyableValue.jsx` | Valor técnico copiável | `value`, `onCopy`, `label`, `className` | `Icon` | `<CopyableValue value="abc_123" />` |
| `DateTimePicker` | `src/components/DateTimePicker.jsx` | Data/hora com popover customizado | `label`, `value`, `defaultValue`, `onChange`, `min`, `max`, `locale`, `timeZone`, `placeholder`, `className` | `Icon`, `Intl` | `<DateTimePicker timeZone="America/Fortaleza" />` |
| `Footer` | `src/components/Footer.jsx` | Rodapé institucional reutilizável | `brandName`, `copyright`, `version`, `technologyLabel`, `socialLinks`, `logo`, `logoSrc`, `logoAlt`, `logoLabel`, `className` | `SocialIcon` | `<Footer brandName="Empresa" logoSrc={logo} socialLinks={links} />` |
| `Icon` | `src/components/Icon.jsx` | Subconjunto Lucide autocontido da demo | `name`, `size`, `className`, `strokeWidth` | SVG nodes Lucide | `<Icon name="search" />` |
| `ImageUpload` | `src/components/ImageUpload.jsx` | Seleção e preview local de imagens | `maxFiles`, `maxSizeMb`, `acceptedTypes`, `onFilesChange`, `className` | `Icon`, File API | `<ImageUpload onFilesChange={setFiles} />` |
| `Input` | `src/components/Input.jsx` | Campo textual base | `label`, `hint`, `error`, `icon`, `clearable`, `size`, props nativas | `Icon` | `<Input label="E-mail" type="email" />` |
| `Modal` | `src/components/Modal.jsx` | Shell reutilizável de diálogo | `open`, `onClose`, `eyebrow`, `title`, `description`, `children`, `footer`, `closeLabel` | `Icon` | `<Modal open={open} title="Título">…</Modal>` |
| `Pagination` | `src/components/Pagination.jsx` | Navegação, total e page size | `totalItems`, `page`, `defaultPage`, `pageSize`, `defaultPageSize`, `pageSizeOptions`, callbacks | `Icon` | `<Pagination totalItems={248} />` |
| `Sidebar` | `src/components/Sidebar.jsx` | Navegação lateral reutilizável | `brand`, `sections`, `activeItemId`, `onItemSelect`, `user`, `mobileOpen`, `onClose`, `onLogout` | `Icon` | `<Sidebar sections={sections} activeItemId="overview" />` |
| `SocialIcon` | `src/components/SocialIcon.jsx` | Ícones sociais de marca usados pelo Footer | `name`, `size`, `className` | SVG nodes MingCute Core Regular | `<SocialIcon name="linkedin" />` |
| `Slider` | `src/components/Slider.jsx` | Seleção numérica por intervalo | `label`, `min`, `max`, `step`, `value`, `defaultValue`, `suffix`, `onChange` | input range nativo + classe reutilizável `slider-control` em `src/index.css` | `<Slider label="Uso" suffix="%" />` |
| `Table` | `src/components/Table.jsx` | Tabela data-driven reutilizável | `columns`, `rows`, `getRowKey`, `className`; `column.render` opcional | React/Tailwind | `<Table columns={columns} rows={rows} />` |
| `Tabs` | `src/components/Tabs.jsx` | Navegação entre painéis | `tabs`, `active`, `onChange` | React/Tailwind | `<Tabs tabs={tabs} active={active} onChange={setActive} />` |
| `ThemeSelector` | `src/components/ThemeSelector.jsx` | Claro/escuro/sistema | Estado interno persistido | `Icon`, `localStorage`, `matchMedia` | `<ThemeSelector />` |
| `TypographySelector` | `src/components/TypographySelector.jsx` | Alternância entre presets tipográficos | Estado interno persistido; `TYPOGRAPHY_PRESETS`, `TYPOGRAPHY_STORAGE_KEY` | `Icon`, `localStorage`, `data-typography` | `<TypographySelector />` |
| `Toast` | `src/components/Toast.jsx` | Feedback transitório | `toast`, `onClose`, `duration`; success/info/warning/error | `Icon`, `feedbackTones` | `<Toast toast={toast} onClose={close} />` |
| `Toggle` | `src/components/Toggle.jsx` | Preferência booleana | `label`, `description`, `checked`, `defaultChecked`, `onChange`, `disabled`, `size`, `fullWidth` | React state/Tailwind | `<Toggle label="Ativo" defaultChecked />` |

### 27.3. Composições da demo

| Composição | Arquivo | Responsabilidade |
| --- | --- | --- |
| `CreateProjectModal` | `src/demo/CreateProjectModal.jsx` | Conteúdo de domínio para o shell reutilizável `Modal` |
| `LoginScreen` | `src/demo/LoginScreen.jsx` | Gate de autenticação demonstrativo |
| `MetricCard` | `src/demo/MetricCard.jsx` | Composição de métrica do dashboard |
| `ProjectTable` | `src/demo/ProjectTable.jsx` | Colunas, linhas e células da tabela de projetos da demo |
| `OverviewPanel` | `src/demo/OverviewPanel.jsx` | Conteúdo da aba Visão geral |
| `ComponentsPanel` | `src/demo/ComponentsPanel.jsx` | Catálogo visual/interativo dos componentes |
| `TokensPanel` | `src/demo/TokensPanel.jsx` | Auditoria visual dos tokens reais de CSS, tipografia e geometria |
| `OriginsPanel` | `src/demo/OriginsPanel.jsx` | Referências externas da variante |

`src/demo/demoData.js` centraliza todo o conteúdo específico da demonstração: marca, logo, labels, navegação, usuário, links sociais, copy do shell e login, dados de métricas/tabela, conteúdo do catálogo de componentes, modal de projeto, referências de Origins, definições descritivas da aba Tokens, credenciais demonstrativas e versão exibida. O asset `src/assets/logo.svg` é importado uma vez nessa configuração e reutilizado por Sidebar e Footer; a tela de login permanece sem marca institucional. Strings puramente estruturais — classes CSS, nomes de ícones, IDs, valores de `role`, variantes e chaves internas — permanecem junto da implementação que as consome.

As composições de `src/demo/` podem ser copiadas como exemplos, mas um projeto consumidor não deve depender delas para acessar os componentes básicos. Ao alterar textos ou dados fictícios da demo, a mudança deve ocorrer em `demoData.js`; os arquivos de composição só devem ser alterados quando houver mudança de estrutura, comportamento ou contrato de renderização.


---

## 28. Identidade resultante

A composição da variante `mongodb` deve construir a seguinte percepção:

```text
font-heading
→ hierarquia e presença; Ubuntu ou Montserrat conforme o preset ativo.

font-body
→ clareza, interface e produtividade; Ubuntu Sans ou Inter.

font-mono
→ tecnologia, identificadores e dados estruturados; Ubuntu Sans Mono ou JetBrains Mono.

#001e2b
→ estrutura principal, foreground sobre acento e maior contraste.

#023430
→ profundidade, seleção no tema claro e superfícies escuras secundárias.

#00ed64
→ ação primária, acento, seleção no tema escuro e destaque de marca.

#00d95b
→ hover/active e variação interativa do verde principal.

#023430 / #00ed64
→ links nos temas claro e escuro, respectivamente.

#d9dfd5 / #e8ece5 / #bcc7c2
→ separadores e bordas de exceção.

#fafafa
→ fundo neutro principal no tema claro.

#ffffff
→ superfície principal de cards, formulários e conteúdo.
```

A referência ao MongoDB deve permanecer restrita à paleta cromática desta branch. A arquitetura visual do projeto — presets tipográficos, escala, radius, pills, ghost states, toasts, breadcrumbs, temas e componentes React — continua sendo definida por este Design System. A troca entre Ubuntu e Montserrat é uma preferência interna da mesma variante e não cria branches distintas.

Cantos claramente arredondados nos componentes internos, controles compactos em formato pill, inputs com borda explícita e formato pill obrigatório, `Toggle` inativo com borda suave, `Slider` sem borda e com track/thumb próprios, input de data/hora, login full-screen como gate inicial obrigatório da demo e painel esquerdo em gradiente escuro sem imagem, sombras discretas, tipografia ampliada e bem hierarquizada, hover ghost, scrollbars limpas, alto contraste e uso criterioso do verde de acento `#00ed64` devem formar a base visual da variante. A superfície externa da tela de login não utiliza radius, borda ou sombra.

O Design System deve funcionar como infraestrutura visual do produto: **Tailwind CSS** materializa tokens/utilities e **React** materializa os componentes reutilizáveis.

Durante desenvolvimento, demos e validações visuais, a versão exibida no rodapé deve representar a versão da paleta da branch; a versão estrutural do projeto permanece definida em `package.json`.
