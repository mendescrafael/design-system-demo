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

A folha principal deve importar o framework pelo mecanismo oficial:

```css
@import "tailwindcss";
```

Os design tokens que precisam gerar utilities devem ser definidos com o modelo CSS-first do Tailwind, usando `@theme` ou `@theme static`. Variáveis CSS comuns em `:root` devem ser reservadas a valores que não precisem participar da geração de utilities.

Exemplo conceitual:

```css
@theme static {
    --color-primary: #212529;
    --color-secondary: #343a40;
    --color-accent: #495057;
    --color-brand-orange: #6c757d;
    --color-accent-soft: #adb5bd;
    --color-background: #e9ecef;
    --color-surface: #f8f9fa;
    --color-link: #343a40;
    --color-link-hover: #212529;

    --font-heading: "Montserrat", sans-serif;
    --font-body: "Inter", sans-serif;
    --font-mono: "JetBrains Mono", monospace;
}
```

A UI não deve ser construída como um catálogo paralelo de classes CSS próprias para cada componente. Combinações recorrentes de utilities devem ser encapsuladas em componentes React.

Exemplos esperados de primitives React:

```text
Button
Input
Select
Card
Badge
Alert / StatusMessage
Table
CopyableValue
Breadcrumbs
Toast
Sidebar
ThemeSelector
```

Esses componentes devem expor variantes e estados por props semânticas, preservar atributos HTML nativos e aceitar `className` apenas como mecanismo complementar de composição.

Não utilizar simultaneamente outro framework ou biblioteca de componentes, como Bootstrap, Material UI, Chakra ou equivalente, salvo decisão arquitetural futura explícita.

### 1.2. Política de dependências do Design System

A camada visual deve permanecer enxuta e previsível. As dependências fundamentais permitidas para materializar o Design System são:

```text
React
React DOM
Tailwind CSS
Lucide React
```

`Vite`, `@vitejs/plugin-react`, `@tailwindcss/vite` e ferramentas equivalentes de build/desenvolvimento são consideradas **tooling** e não fazem parte da API nem do contrato visual do Design System.

Bibliotecas adicionais de UI, styling, composição de classes ou primitives não devem ser adicionadas sem necessidade arquitetural explícita. Dependências como Material UI, Chakra, Bootstrap, Radix UI, Headless UI, `clsx`, `classnames`, CVA ou equivalentes devem ser avaliadas caso a caso e não fazem parte da baseline do sistema.

Também não deve ser usado Tailwind via CDN em produção.

---

## 2. Paleta de cores

### 2.1. Cores principais

A variante `light-steel` utiliza uma escala monocromática de cinzas frios disponível em:

- https://coolors.co/palette/f8f9fa-e9ecef-dee2e6-ced4da-adb5bd-6c757d-495057-343a40-212529

A alteração desta branch é cromática. Tipografia, geometria, componentes e arquitetura React/Tailwind permanecem as mesmas da base do projeto.

```text
Surface:           #f8f9fa
Background:        #e9ecef
Borda suave:       #dee2e6
Borda:             #ced4da
Neutro:            #adb5bd
Muted:             #6c757d
Acento:            #495057
Secundária:        #343a40
Primária:          #212529
```

### Estrutura escura — `#212529` e `#343a40`

Esses tons ancoram navegação, tema escuro, texto de alta hierarquia e superfícies com maior contraste.

### Acento — `#495057`

O acento principal permanece deliberadamente neutro. CTAs com esse fundo devem usar texto `#f8f9fa`.

### Neutros intermediários

`#6c757d` e `#adb5bd` devem ser usados para conteúdo secundário, estados discretos e apoio visual.

### Superfícies e bordas

`#e9ecef` funciona como background claro, enquanto `#f8f9fa` representa surfaces elevadas. `#dee2e6` e `#ced4da` ficam disponíveis para separação e bordas de exceção.

### 2.2. Temas claro, escuro e sistema

```css
:root,
[data-theme="light"] {
    --color-background: #e9ecef;
    --color-surface: #f8f9fa;
    --color-text-primary: #212529;
    --color-text-secondary: #495057;
    --color-text-muted: #6c757d;
    --color-link: #343a40;
    --color-link-hover: #212529;
}

[data-theme="dark"] {
    --color-background: #212529;
    --color-surface: #343a40;
    --color-text-primary: #f8f9fa;
    --color-text-secondary: #dee2e6;
    --color-text-muted: #adb5bd;
    --color-link: #ced4da;
    --color-link-hover: #f8f9fa;
}
```

O modo `Sistema` continua acompanhando `prefers-color-scheme`.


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

#### Estados selecionados por tema

No tema claro, tabs selecionadas, itens ativos da `Sidebar` e a opção ativa do seletor usam `#212529` (`primary`) com texto branco. No tema escuro, tabs selecionadas e itens ativos da `Sidebar` usam `#495057` (`accent`) com texto branco, evitando colisão com o background `#212529` e a surface `#343a40`.

---

## 3. Paleta funcional

```css
@theme static {
    --color-primary: #212529;
    --color-secondary: #343a40;
    --color-accent: #495057;
    --color-brand-orange: #6c757d;
    --color-accent-soft: #adb5bd;
    --color-background: #e9ecef;
    --color-surface: #f8f9fa;
    --color-text-primary: #212529;
    --color-text-secondary: #495057;
    --color-text-muted: #6c757d;
    --color-link: #343a40;
    --color-link-hover: #212529;
    --color-border: #ced4da;
    --color-border-soft: #dee2e6;
    --color-border-strong: #adb5bd;
}
```

Cores semânticas de sucesso, atenção, erro e informação continuam independentes da identidade da variante.

---

## 4. Contraste e acessibilidade

`#212529` sobre `#f8f9fa` fornece alto contraste para conteúdo principal. CTAs em `#495057` usam texto `#f8f9fa`. No tema escuro, a hierarquia é construída com `#f8f9fa`, `#dee2e6`, `#adb5bd` e `#ced4da` sobre `#212529`/`#343a40`.

A acessibilidade permanece requisito estrutural do Design System.

---

### Origens da variante

Os recursos externos utilizados pela variante ficam centralizados também na aba `Origens` do demo.

- Ícones: https://lucide.dev/icons/
- Paleta: https://coolors.co/palette/f8f9fa-e9ecef-dee2e6-ced4da-adb5bd-6c757d-495057-343a40-212529

---

## 5. Sistema tipográfico

A identidade utiliza três famílias tipográficas com responsabilidades distintas.

```text
Títulos:       Montserrat
Corpo/UI:      Inter
Monoespaçado:  JetBrains Mono
```

Essa separação deve ser mantida em toda a plataforma.

---

## 6. Montserrat — títulos

Montserrat deve ser utilizada para elementos de maior hierarquia visual.

Fonte: https://fonts.google.com/specimen/Montserrat.

Aplicações:

- `h1`;
- `h2`;
- `h3`;
- Títulos de páginas;
- Títulos de cards;
- Chamadas de destaque;
- Grandes métricas;
- Elementos institucionais;
- Headings de landing pages;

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

Montserrat não deve ser usada como fonte principal para textos longos.

---

## 7. Inter — interface e conteúdo

Inter deve ser a fonte padrão da aplicação.

Ela deve ser utilizada em praticamente todos os componentes funcionais da interface.

Fonte: https://fonts.google.com/specimen/Inter.

Exemplos:

- Parágrafos;
- Menus;
- Tabelas;
- Formulários;
- Labels;
- Botões;
- Badges;
- Filtros;
- Modais;
- Notificações;
- Breadcrumbs;
- Tooltips;
- Textos auxiliares;
- Sidebar;
- Navegação;
- Dashboards;

Pesos recomendados:

```text
400 — Regular
500 — Medium
600 — SemiBold
```

Uso aproximado:

```text
400 → conteúdo e textos corridos
500 → labels, menus e botões
600 → destaque e subtítulos de interface
```

Exemplo:

```jsx
<p className="font-body font-normal">
    Conteúdo da interface
</p>
```

---

## 8. JetBrains Mono — dados técnicos

JetBrains Mono deve possuir função semântica dentro da plataforma.

Sua utilização deve indicar ao usuário que determinado conteúdo representa um valor técnico ou estruturado.

Fonte: https://fonts.google.com/specimen/JetBrains+Mono.

Pode ser aplicada em:

- Chaves de acesso;
- Tokens;
- IDs;
- UUIDs;
- Hashes;
- Códigos Pix;
- Identificadores;
- Comandos;
- Trechos de terminal;
- Logs;
- IPs;
- URLs técnicas;
- Snippets;
- Valores copiáveis;

Exemplos:

```text
AH-VWFXR1XZN5

550e8400-e29b-41d4-a716-446655440000

make payment-approve-dev CODE=AH-VWFXR1XZN5
```

Exemplo React/Tailwind:

```jsx
<code className="font-mono">AH-VWFXR1XZN5</code>
```

JetBrains Mono não deve ser utilizada meramente como elemento decorativo.

Se um conteúdo utiliza essa família, ele deve possuir significado técnico.

---

## 9. Tokens tipográficos

A implementação deve evitar referências diretas às fontes dentro dos componentes.

Utilizar tokens:

```css
@theme static {
    --font-heading: "Montserrat", sans-serif;
    --font-body: "Inter", sans-serif;
    --font-mono: "JetBrains Mono", monospace;
}
```

Isso deve disponibilizar utilities semânticas como:

```text
font-heading
font-body
font-mono
```

Os componentes React devem consumir essas utilities em vez de declarar famílias diretamente.

### 9.1. Escala tipográfica

A plataforma deve utilizar uma escala tipográfica ligeiramente ampliada em relação aos padrões compactos de frameworks, priorizando legibilidade, presença visual e uma aparência contemporânea sem perder densidade operacional.

A escala de referência validada no projeto demo é:

```css
@theme static {
    --text-xs: 0.875rem;   /* 14px */
    --text-sm: 1rem;       /* 16px */
    --text-base: 1.125rem; /* 18px */
    --text-lg: 1.25rem;    /* 20px */
    --text-xl: 1.5rem;     /* 24px */
    --text-2xl: 1.75rem;   /* 28px */
    --text-3xl: 2.125rem;  /* 34px */
}
```

Os respectivos `line-height` devem permanecer confortáveis e proporcionais, evitando compressão vertical excessiva. A hierarquia relativa entre `xs`, `sm`, `base`, `lg`, `xl`, `2xl` e `3xl` deve ser preservada em toda a aplicação.

Uso recomendado:

```text
xs    → metadados, auxiliares e microcopy
sm    → labels, badges, textos secundários e células compactas
base  → corpo padrão da aplicação e controles
lg    → subtítulos e destaques intermediários
xl    → títulos de cards e seções
2xl   → títulos de página
3xl   → destaques principais, métricas e headings de alta hierarquia
```

A escala deve ser definida centralmente no tema Tailwind. Evitar ajustar tamanhos de fonte isoladamente em componentes sem uma justificativa semântica clara.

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
12px   → inputs, selects e controles de formulário
16px   → cards e componentes padrão
20px   → dropdowns, popovers e superfícies elevadas
24px   → modais e grandes superfícies
9999px → botões, badges, chips, filtros, tabs e controles em formato pill
```

O formato `pill` é uma característica visual preferencial para elementos de ação e seleção. Componentes de grande superfície, como cards e modais, devem usar radius alto sem distorcer sua geometria ou comprometer a densidade da interface.

---

## 12. Sombras

Sombras devem ser discretas.

A interface não deve depender de sombras fortes para estabelecer hierarquia.

Sugestão:

```css
@theme static {
    --shadow-xs:
        0 1px 2px rgba(19, 25, 33, 0.04);

    --shadow-sm:
        0 1px 2px rgba(19, 25, 33, 0.05),
        0 3px 8px rgba(19, 25, 33, 0.04);

    --shadow-md:
        0 4px 16px rgba(19, 25, 33, 0.08);

    --shadow-lg:
        0 10px 30px rgba(19, 25, 33, 0.10);
}
```

Uso:

```text
shadow-xs → inputs e pequenos componentes elevados
shadow-sm → cards
shadow-md → dropdowns e popovers
shadow-lg → modais e overlays
```

---

## 13. Bordas

Os elementos e componentes não devem possuir bordas por padrão. A separação visual deve seguir, preferencialmente, esta ordem:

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
    --color-border: #ced4da;
    --color-border-soft: #e9ecef;
    --color-border-strong: #343a40;
}
```

Os tokens de borda devem permanecer disponíveis para exceções. Seu uso deve ser explícito e justificado no componente; não aplicar `border` automaticamente em cards, inputs, tabelas, badges ou demais primitives.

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

O CTA principal deve utilizar o cinza de acento com texto claro.

A variante `primary` deve corresponder semanticamente a:

```text
Background → #495057 / token accent
Text       → #212529 / token text-primary
Radius     → pill / token radius-full
Font       → Inter
Weight     → 600
```

Hover de referência:

```text
#adb5bd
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
Hover   → cor secundária com baixa opacidade
Active  → reforço sutil da mesma família cromática
Texto   → text-primary / text-secondary conforme o contexto
```

Referência Tailwind:

```jsx
className="bg-transparent hover:bg-secondary/7"
```

O mesmo princípio deve ser reutilizado em itens de navegação não selecionados, menus e controles equivalentes. Em especial, itens não ativos do `Sidebar` devem usar comportamento `ghost` no hover, evitando fundo branco sólido.

Exemplo conceitual:

```jsx
<Button variant="primary">Continuar</Button>
<Button variant="outline">Cancelar</Button>
<Button variant="danger">Excluir</Button>
```

O componente deve preservar `type`, `disabled`, atributos `aria-*`, foco por teclado e estados de loading quando aplicáveis.

As variantes devem encapsular as combinações recorrentes de utilities Tailwind; as telas não devem reconstruir cada variante manualmente.

Botões não devem possuir sombras muito evidentes.

Uma sombra leve pode ser aplicada ao CTA principal apenas quando houver necessidade de maior hierarquia.

---

## 16. Inputs e formulários

Campos de formulário devem ser implementados por componentes React reutilizáveis, como `Input` e `Select`, ou abstração equivalente coerente com a aplicação, usando Tailwind CSS.

Características:

- Fundo branco;
- Sem borda por padrão; usar borda apenas quando necessária para clareza, estado ou acessibilidade;
- Radius visivelmente arredondado, preferencialmente `12px` ou superior;
- Tipografia Inter;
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

O foco deve utilizar `#495057` ou `#343a40`, conforme o contexto do componente, por meio dos tokens/utilities do Tailwind, preferencialmente com `ring` perceptível. Uma borda de foco só deve ser adicionada quando necessária para reforçar a acessibilidade.

Não criar classes CSS paralelas `.input`, `.select`, `.field` quando a mesma decisão puder ser encapsulada pelo componente React e pelas utilities Tailwind.

### 16.1. Barras de busca e controles semelhantes

Barras de busca, filtros compactos e controles equivalentes de consulta devem preferir formato `pill`, reforçando a linguagem geométrica da plataforma.

Referência:

```text
Radius → radius-full / 9999px
Altura → confortável para interação, preferencialmente 48px ou superior em busca global
Fundo  → surface
Borda  → ausente por padrão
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

O formato `pill` pode ser reutilizado em componentes semanticamente semelhantes, como filtros rápidos, seletores compactos, chips de consulta e controles de pesquisa.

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

A escala neutra da variante não deve substituir automaticamente todas as cores semânticas.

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

O tempo de exibição automático pode usar aproximadamente `4s` como referência para mensagens simples, desde que o conteúdo não exija leitura prolongada ou ação obrigatória.

Toasts não devem substituir mensagens persistentes de validação de formulário, alerts críticos ou feedback que precise permanecer visível até resolução do usuário.

A UI pode empilhar múltiplos toasts quando necessário, preservando espaçamento, legibilidade e ordem temporal.

---

## 18. Navegação

Em aplicações com navegação lateral, a navegação principal deve combinar `Sidebar` e área de conteúdo com hierarquia clara e baixo ruído visual.

A configuração validada para o `Sidebar` é clara e integrada ao restante da página:

```text
Sidebar:
#e9ecef / token background

Separação do conteúdo:
divisor vertical de 1px usando token neutro de borda

Item normal:
texto primário/ secundário sobre fundo transparente

Item hover:
comportamento ghost
background secundário com baixa opacidade
referência: hover:bg-secondary/7

Item ativo:
#212529 / token primary

Texto do item ativo:
#f8f9fa

Indicador lateral adicional:
não utilizar
```

No tema claro, a seleção deve ser comunicada pelo fundo primário `#212529`, sem barra vertical ou marcador redundante. No tema escuro, tabs e itens ativos da Sidebar usam `#495057` para manter contraste com `#212529`/`#343a40`; o ThemeSelector preserva sua própria indicação de opção ativa.

A área de navegação deve suportar crescimento do número de itens. Quando o conteúdo ultrapassar a altura disponível:

- Manter identidade/cabeçalho do sidebar fixos quando aplicável;
- Manter bloco de perfil/ações de rodapé estável quando aplicável;
- Tornar a lista de navegação rolável com `overflow-y-auto`;
- Evitar que a rolagem interna desloque elementos estruturais que precisam permanecer disponíveis.

O `Sidebar` deve usar a mesma cor de fundo da página para integração visual. O divisor vertical fornece separação suficiente sem criar uma superfície concorrente.

### 18.1. Breadcrumbs

Breadcrumbs devem ser utilizados para comunicar contexto e hierarquia de navegação em páginas internas.

A representação pode usar itens arredondados/chips, coerentes com a linguagem `pill`, desde que a hierarquia continue fácil de interpretar.

Exemplo conceitual:

```jsx
<Breadcrumbs aria-label="breadcrumb">
    <Breadcrumb href="#" icon={<Home />}>
        Workspace
    </Breadcrumb>

    <Breadcrumb current>
        Visão geral
    </Breadcrumb>
</Breadcrumbs>
```

Diretrizes:

- Usar Lucide para ícones;
- Separadores discretos, como `ChevronRight`;
- Item atual sem link e visualmente destacado;
- Evitar excesso de níveis;
- Preservar leitura por tecnologias assistivas com `aria-label` e semântica apropriada.

---

## 19. Tabelas e interfaces densas

O padrão de tabela deve ser disponibilizado como primitive/componente React reutilizável, estilizado com Tailwind CSS, preservando semântica nativa de `table`, `thead`, `tbody`, `th` e `td`.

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
- Tipografia Inter;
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

O componente deve combinar os tokens equivalentes a fundo `#e9ecef`, texto `#212529`, radius arredondado (preferencialmente `12px` ou superior), tipografia monoespaçada e ação explícita de copiar quando aplicável. Não deve possuir borda por padrão; `#ced4da` fica disponível somente quando a separação visual realmente exigir.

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
:root {
    scrollbar-width: thin;
    scrollbar-color: rgb(35 47 62 / 28%) transparent;
}

*::-webkit-scrollbar {
    width: 10px;
    height: 10px;
}

*::-webkit-scrollbar-track {
    background: transparent;
}

*::-webkit-scrollbar-thumb {
    background: rgb(35 47 62 / 22%);
    border: 3px solid transparent;
    border-radius: 9999px;
    background-clip: padding-box;
}

*::-webkit-scrollbar-thumb:hover {
    background: rgb(35 47 62 / 36%);
    border: 3px solid transparent;
    background-clip: padding-box;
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

O sistema oficial de ícones da plataforma deve ser **Lucide**, usando como referência o catálogo em https://lucide.dev/icons/.

Na aplicação React, a implementação preferencial e oficial deve utilizar o pacote **`lucide-react`**. Os ícones devem ser importados individualmente para preservar tree shaking e evitar inclusão desnecessária de código no bundle.

Exemplo:

```jsx
import { Search, Bell, Copy, Plus } from 'lucide-react';
```

Os componentes React devem reutilizar os ícones do Lucide em vez de misturar bibliotecas, SVGs equivalentes ou famílias visuais diferentes, salvo quando um ícone específico de marca ou domínio não existir no conjunto.

Não copiar ou manter manualmente SVG paths do Lucide dentro da aplicação principal. Essa abordagem só é aceitável em artefatos autocontidos, demos, documentação estática ou situações tecnicamente justificadas.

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

`#495057` deve ser reservado às ações de maior prioridade; `#6c757d` funciona como acento secundário. Ícones Lucide devem respeitar espessura e tamanho consistentes entre contextos equivalentes.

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

- `#212529` / `primary` → estados selecionados de menu, tabs e ThemeSelector;
- Cinza `#495057` → ação/CTA;
- Cinza médio `#6c757d` → apoio e destaque secundário;
- JetBrains Mono → informação técnica;
- Vermelho → erro ou ação destrutiva;
- Montserrat → hierarquia editorial;
- Inter → interface;
- Lucide / `lucide-react` → sistema oficial de ícones;
- Superfície branca → camada de conteúdo;
- Ausência de borda → padrão estrutural dos componentes;
- Focus ring / outline acessível → indicador de interação, não borda decorativa;
- Radius alto / pill → linguagem geométrica preferencial;
- Ghost → hover/ações discretas sem criar superfície sólida concorrente;
- Busca e filtros compactos → formato pill quando ergonomicamente adequado;
- Toast → feedback transitório semântico de sucesso, informação, aviso e erro;
- ThemeSelector → escolha global entre claro, escuro e sistema;
- Tema escuro → reutilização dos mesmos tokens de marca com surfaces e textos semanticamente invertidos;
- Scrollbar clean → suporte de navegação discreto e não decorativo;
- Sombra → mudança de elevação;

A consistência semântica é mais importante do que variações decorativas.

No tema escuro, tabs e itens ativos da Sidebar devem usar uma cor de seleção que contraste claramente com `background` e `surface`, evitando que o estado selecionado se confunda com a própria superfície.

---

## 27. Design tokens fundamentais

A implementação deve consolidar os fundamentos no tema CSS-first do Tailwind CSS.

Exemplo inicial:

```css
@import "tailwindcss";

@theme static {
    /* Brand */
    --color-primary: #212529;
    --color-secondary: #343a40;
    --color-accent: #495057;
    --color-brand-orange: #6c757d;
    --color-accent-soft: #adb5bd;

    /* Surfaces */
    --color-background: #e9ecef;
    --color-surface: #f8f9fa;

    /* Text */
    --color-text-primary: #212529;
    --color-text-secondary: #343a40;
    --color-text-muted: #343a40;

    /* Links */
    --color-link: #343a40;
    --color-link-hover: #212529;

    /* Borders */
    --color-border: #ced4da;
    --color-border-soft: #e9ecef;
    --color-border-strong: #343a40;

    /* Typography */
    --font-heading: "Montserrat", sans-serif;
    --font-body: "Inter", sans-serif;
    --font-mono: "JetBrains Mono", monospace;

    /* Type scale */
    --text-xs: 0.875rem;   /* 14px */
    --text-sm: 1rem;       /* 16px */
    --text-base: 1.125rem; /* 18px */
    --text-lg: 1.25rem;    /* 20px */
    --text-xl: 1.5rem;     /* 24px */
    --text-2xl: 1.75rem;   /* 28px */
    --text-3xl: 2.125rem;  /* 34px */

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
        0 1px 2px rgba(19, 25, 33, 0.04);

    --shadow-sm:
        0 1px 2px rgba(19, 25, 33, 0.05),
        0 3px 8px rgba(19, 25, 33, 0.04);

    --shadow-md:
        0 4px 16px rgba(19, 25, 33, 0.08);

    --shadow-lg:
        0 10px 30px rgba(19, 25, 33, 0.10);
}
```

A nomenclatura final deve respeitar os namespaces suportados pela versão instalada do Tailwind e produzir utilities previsíveis.

Os componentes React devem consumir esses tokens por utilities Tailwind, evitando valores arbitrários repetidos.

Valores que não devam gerar utilities podem permanecer como CSS custom properties comuns fora de `@theme`.

### 27.1. Catálogo de componentes React

O Design System deve possuir uma camada explícita de componentes React próprios.

Conjunto fundamental:

```text
Button
Input
Select
Card
Badge
Alert / StatusMessage
Table
CopyableValue
```

Diretrizes:

- Usar Tailwind CSS internamente;
- Expor variantes por props semânticas;
- Preservar atributos HTML nativos;
- Permitir composição por `children`;
- Aceitar `className` como extensão controlada;
- Evitar dependências externas apenas para composição de classes;
- Não duplicar lógica funcional de domínio dentro dos componentes de UI;
- Manter acessibilidade por teclado e ARIA;
- Testar estados e variantes importantes sem acoplar os testes à ordem completa das classes.

Componentes mais complexos como Modal, Tabs, Drawer e Popover devem ser criados quando um fluxo real exigir, preservando este mesmo contrato arquitetural. `Toast`, `Breadcrumbs` e `Sidebar` fazem parte do conjunto já validado e devem seguir as regras específicas deste documento.

---

## 28. Identidade resultante

A composição da variante `light-steel` deve construir a seguinte percepção:

```text
#f8f9fa / #e9ecef
→ leveza, surfaces e background.

#dee2e6 / #ced4da
→ separação e bordas discretas.

#adb5bd / #6c757d
→ apoio, muted e hierarquia intermediária.

#495057
→ acento e ação principal.

#343a40 / #212529
→ estrutura, navegação, texto e tema escuro.
```

A variante permanece estritamente cromática: tipografia, escala, radius, pills, ghost states, toasts, breadcrumbs, layout e componentes React continuam os mesmos da base do projeto.

A versão exibida no rodapé representa a versão da paleta da branch; `package.json` mantém a versão estrutural do projeto.
