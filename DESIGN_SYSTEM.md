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
    --color-primary: #131921;
    --color-secondary: #232f3e;
    --color-accent: #ffd814;
    --color-brand-orange: #ff9900;
    --color-accent-soft: #febd69;
    --color-background: #f0f2f2;
    --color-surface: #ffffff;
    --color-link: #2162a1;
    --color-link-hover: #0c3353;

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

A identidade deve utilizar como núcleo as seguintes cores:

```text
Primária:          #131921
Secundária:        #232f3e
Acento complementar:#ffd814
Marca / botão primário: #ff9900
Acento secundário: #febd69
Background:        #f0f2f2
Surface:           #ffffff
Link:              #2162a1
Link hover:        #0c3353
```

### Cor primária — `#131921`

A cor primária representa a base estrutural mais escura da plataforma.

Deve ser utilizada principalmente em:

- Navegação principal;
- Cabeçalhos;
- Barras laterais;
- Áreas institucionais escuras;
- Fundos de alta hierarquia visual;
- Elementos que precisam ancorar visualmente a interface.

Ela deve transmitir estabilidade, contraste e solidez.

---

### Cor secundária — `#232f3e`

A cor secundária complementa a primária e permite criar profundidade dentro da mesma família de tons escuros.

Pode ser utilizada em:

- Navegação secundária;
- Superfícies escuras secundárias;
- Menus;
- Estados de hover em áreas escuras;
- Áreas internas;
- Elementos auxiliares;
- Variações de navegação.

A proximidade cromática entre `#131921` e `#232f3e` deve ser explorada para construir camadas e profundidade.

---

### Acento complementar / CTA secundário — `#ffd814`

O amarelo funciona como acento complementar e CTA secundário da interface.

Deve ser reservado para destaques e ações complementares que precisem atrair atenção sem assumir o papel do botão primário.

Exemplos:

- CTA secundário;
- Estados interativos de destaque;
- Ações de checkout ou pagamento;
- Elementos selecionados de alta prioridade;
- Destaques operacionais importantes.

O amarelo não deve dominar grandes áreas da interface. Seu impacto depende de sua utilização controlada.

---

### Marca e botão primário — `#ff9900`

O laranja deve funcionar como cor de Marca e como fundo padrão de `Button.primary`, além de atuar como elemento de identidade visual.

Pode ser utilizado em:

- Indicadores ativos;
- Pequenos detalhes institucionais;
- Ícones de destaque;
- Marcadores;
- Elementos de marca;
- Botões primários e ações de maior prioridade.

---

### Acento secundário — `#febd69`

O tom `#febd69` deve servir como apoio aos acentos quentes, especialmente em estados de hover, elementos auxiliares e superfícies interativas que precisem de destaque mais suave.

---

### Links — `#2162a1` e `#0c3353`

Links devem utilizar `#2162a1` como cor padrão e `#0c3353` para hover/active, preservando uma affordance convencional e claramente distinta das ações primárias em `#ff9900`.

---

### Background — `#f0f2f2`

A cor `#f0f2f2` deve ser usada como fundo claro principal da plataforma.

Seu cinza muito claro cria separação suficiente em relação às superfícies brancas sem competir com o conteúdo.

Pode ser utilizada em:

- Background principal;
- Áreas de navegação clara;
- Grandes superfícies;
- Páginas públicas;
- Dashboards;
- Formulários.

O branco puro deve continuar sendo utilizado nas superfícies que precisam se destacar sobre o background.

Exemplo:

```text
Background: #f0f2f2
Surface:    #ffffff
```

Como regra visual aproximada, a composição pode seguir:

```text
70–80% → superfícies claras e fundos
15–25% → cores primária e secundária
5–10%  → acentos quentes e links
```

### 2.2. Temas claro, escuro e sistema

A plataforma deve oferecer três preferências explícitas de tema:

```text
Claro
Escuro
Sistema
```

O seletor deve ficar em uma área global e de acesso imediato, preferencialmente no topo da aplicação junto à busca e demais controles globais. A apresentação adotada é um menu suspenso compacto em formato `pill`, usando ícones Lucide equivalentes a `Sun`, `Moon` e `Monitor`.

Regras de comportamento:

- `Claro` força a aplicação do tema claro;
- `Escuro` força a aplicação do tema escuro;
- `Sistema` resolve o tema a partir de `prefers-color-scheme`;
- No modo `Sistema`, mudanças de preferência do sistema operacional devem ser refletidas durante a sessão;
- A preferência escolhida deve ser persistida localmente quando o ambiente permitir;
- A aplicação deve definir o tema antes da primeira renderização sempre que possível, evitando flash de tema incorreto;
- O atributo `color-scheme` do documento deve acompanhar o tema resolvido;
- O `meta[name="theme-color"]` deve acompanhar a superfície estrutural do tema ativo.

O tema escuro deve reutilizar a mesma identidade cromática do Design System, priorizando as cores escuras já existentes em vez de criar uma segunda paleta independente.

Tokens semânticos de referência:

```css
/* Tema claro */
:root,
[data-theme="light"] {
    --color-background: #f0f2f2;
    --color-surface: #ffffff;
    --color-text-primary: #0f1111;
    --color-text-secondary: #232f3e;
    --color-text-muted: #232f3e;
    --color-link: #2162a1;
    --color-link-hover: #0c3353;
}

/* Tema escuro */
[data-theme="dark"] {
    --color-background: #131921;
    --color-surface: #232f3e;
    --color-text-primary: #f0f2f2;
    --color-text-secondary: #e6e6e6;
    --color-text-muted: #e6e6e6;
    --color-link: #febd69;
    --color-link-hover: #ffd814;

    --color-border: rgb(230 230 230 / 0.14);
    --color-border-soft: rgb(230 230 230 / 0.08);
    --color-border-strong: rgb(230 230 230 / 0.32);
}
```

As cores estruturais de marca permanecem estáveis entre os temas:

```text
Primary       → #131921
Secondary     → #232f3e
Accent / CTA complementar → #ffd814
Brand Orange / Button primary → #ff9900
Accent Soft   → #febd69
```

No tema escuro:

- `#131921` deve ser o background principal;
- `#232f3e` deve representar surfaces, cards, inputs e elementos elevados;
- Textos principais devem migrar para `#f0f2f2`;
- Textos secundários podem utilizar `#e6e6e6` com opacidade reduzida;
- Links podem utilizar `#febd69`, com `#ffd814` no hover, garantindo contraste e coerência com a identidade;
- Bordas, quando estritamente necessárias, devem usar tons claros com baixa opacidade;
- Sombras devem ganhar opacidade adequada para superfícies escuras, sem produzir halos fortes;
- Scrollbars devem permanecer discretas, usando thumb claro translúcido sobre trilho transparente;
- Cores semânticas de sucesso, informação, aviso e erro devem usar fundos translúcidos e textos claros no tema escuro, preservando legibilidade.

A implementação deve preferir a troca de **tokens semânticos**, permitindo que os componentes existentes se adaptem automaticamente ao tema. Evitar manter duas árvores de componentes ou duplicar layouts para claro e escuro.

Exemplo de seletor:

```jsx
<ThemeSelector
    options={["light", "dark", "system"]}
/>
```

O gatilho deve expor estado de abertura por `aria-expanded`; as opções do menu devem expor seleção acessível por semântica equivalente a `menuitemradio`/`aria-checked`, mantendo `aria-label`/`title` descritivos sem rótulos textuais visíveis.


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

#### Seleção no tema escuro

Tabs selecionadas e itens ativos da `Sidebar` devem usar `#ffd814` (`accent`) com texto `#131921` (`primary`). Essa cor de seleção deve permanecer visualmente distinta de `background` e `surface` do tema escuro.

---

## 3. Paleta funcional

As cores principais representam a identidade da plataforma, mas o design system deve possuir tokens adicionais para necessidades funcionais e de interação.

Sugestão inicial:

```css
@theme static {
    --color-primary: #131921;
    --color-secondary: #232f3e;

    --color-accent: #ffd814;
    --color-brand-orange: #ff9900;
    --color-accent-soft: #febd69;

    --color-background: #f0f2f2;
    --color-surface: #ffffff;

    --color-text-primary: #0f1111;
    --color-text-secondary: #232f3e;
    --color-text-muted: #232f3e;

    --color-link: #2162a1;
    --color-link-hover: #0c3353;

    --color-border: #e6e6e6;
    --color-border-soft: #f0f2f2;
    --color-border-strong: #232f3e;
}
```

Textos secundários e muted podem consumir `#232f3e` com opacidade reduzida por utility quando necessário, evitando proliferar novos cinzas fora da paleta.

Posteriormente, o design system deve incluir tokens específicos para:

- Sucesso;
- Atenção;
- Erro;
- Informação;
- Estados neutros;
- Elementos desabilitados.

Essas cores semânticas não devem competir visualmente com a identidade principal.

---

## 4. Contraste e acessibilidade

A combinação entre as cores escolhidas apresenta excelente contraste quando utilizada corretamente.

`#0f1111` sobre `#f0f2f2` possui contraste aproximado de **16,86:1** e deve ser a combinação padrão para textos sobre o background principal.

Texto branco sobre `#131921` possui contraste aproximado de **17,67:1**, enquanto branco sobre `#232f3e` fica em aproximadamente **13,57:1**; ambas as combinações são adequadas para navegação escura.

O acento/CTA complementar `#ffd814` deve utilizar texto `#0f1111`, combinação com contraste aproximado de **13,61:1**.

Links `#2162a1` sobre branco possuem contraste aproximado de **6,31:1**; no hover, `#0c3353` aumenta esse contraste para aproximadamente **13,01:1**.

Um botão principal deve preferencialmente utilizar os tokens por meio do componente React do Design System:

```jsx
<Button variant="primary">
    Confirmar
</Button>
```

A variante `primary` deve resolver para Marca `#ff9900` com texto `#0f1111`.

O laranja `#ff9900` atua como cor dos botões primários e também como acento de marca. O amarelo `#ffd814` permanece disponível como acento/CTA complementar.

A acessibilidade deve ser considerada requisito estrutural do design system, e não um ajuste posterior.

---

### Origens da variante

Os recursos externos utilizados pela variante devem permanecer centralizados também na aba `Origens` do demo.

- Ícones: https://lucide.dev/icons/
- Paleta: https://www.amazon.com.br/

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
    --color-border: #e6e6e6;
    --color-border-soft: #f0f2f2;
    --color-border-strong: #232f3e;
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

O botão primário deve utilizar a cor de Marca `#ff9900`. O amarelo `#ffd814` permanece disponível como acento/CTA complementar.

A variante `primary` deve corresponder semanticamente a:

```text
Background → #ff9900 / token brand-orange
Text       → #0f1111 / token text-primary
Radius     → pill / token radius-full
Font       → Inter
Weight     → 600
```

Hover de referência:

```text
#febd69
```

Na variante Amazon, `Button.primary` deve consumir `brand-orange`, e não `accent`.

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

O foco deve utilizar `#ffd814` ou `#2162a1`, conforme o contexto do componente, por meio dos tokens/utilities do Tailwind, preferencialmente com `ring` perceptível. Uma borda de foco só deve ser adicionada quando necessária para reforçar a acessibilidade.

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

O amarelo de ação e o laranja de marca não devem substituir automaticamente todas as cores semânticas.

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
#f0f2f2 / token background

Separação do conteúdo:
divisor vertical de 1px usando token neutro de borda

Item normal:
texto primário/ secundário sobre fundo transparente

Item hover:
comportamento ghost
background secundário com baixa opacidade
referência: hover:bg-secondary/7

Item ativo:
#232F3E / token secondary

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

O componente deve combinar os tokens equivalentes a fundo `#f0f2f2`, texto `#131921`, radius arredondado (preferencialmente `12px` ou superior), tipografia monoespaçada e ação explícita de copiar quando aplicável. Não deve possuir borda por padrão; `#e6e6e6` fica disponível somente quando a separação visual realmente exigir.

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

O laranja `#ff9900` deve ser preferido para botões primários e destaque de marca em ícones; o amarelo `#ffd814` permanece como acento complementar e para estados interativos específicos. Ícones Lucide devem respeitar espessura e tamanho consistentes entre contextos equivalentes.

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

- Laranja `#ff9900` → botões primários, marca e destaque;
- Amarelo `#ffd814` → acento/CTA complementar e estados interativos;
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
    --color-primary: #131921;
    --color-secondary: #232f3e;
    --color-accent: #ffd814;
    --color-brand-orange: #ff9900;
    --color-accent-soft: #febd69;

    /* Surfaces */
    --color-background: #f0f2f2;
    --color-surface: #ffffff;

    /* Text */
    --color-text-primary: #0f1111;
    --color-text-secondary: #232f3e;
    --color-text-muted: #232f3e;

    /* Links */
    --color-link: #2162a1;
    --color-link-hover: #0c3353;

    /* Borders */
    --color-border: #e6e6e6;
    --color-border-soft: #f0f2f2;
    --color-border-strong: #232f3e;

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

A composição final deve construir a seguinte percepção:

```text
Montserrat
→ marca, hierarquia e presença.

Inter
→ clareza, interface e produtividade.

JetBrains Mono
→ tecnologia, identificadores e dados estruturados.

#131921
→ estrutura principal, navegação e contraste institucional.

#232f3e
→ profundidade e hierarquia escura secundária.

#ffd814
→ acento complementar, CTA secundário e estados interativos.

#ff9900
→ botões primários, acento de marca, energia e destaque institucional.

#febd69
→ apoio aos acentos quentes e estados secundários.

#2162a1 / #0c3353
→ links e seus estados de interação.

#0f1111
→ texto principal de alto contraste.

#f0f2f2
→ fundo neutro e separação entre superfícies.

#ffffff
→ superfície principal de cards, formulários e conteúdo.
```

O resultado deve ser uma interface contemporânea, tecnológica e reconhecível, com personalidade própria sem comprometer a usabilidade.

A identidade deve evitar tendências excessivamente efêmeras.

Cantos claramente arredondados, controles compactos em formato pill, sombras discretas, tipografia ampliada e bem hierarquizada, hover ghost, scrollbars limpas, alto contraste e uso criterioso das cores quentes de ação e marca devem formar a base visual da plataforma.

O design system deve funcionar como infraestrutura visual do produto: **Tailwind CSS** materializa tokens/utilities e **React** materializa os componentes reutilizáveis. Os componentes podem evoluir, mas as regras de cor, tipografia, espaçamento, semântica e hierarquia devem permanecer consistentes em toda a experiência.

Durante desenvolvimento, demos e validações visuais, a versão exibida no rodapé deve representar a versão da paleta da branch; a versão estrutural do projeto permanece definida em `package.json`.

O tema claro, escuro ou de sistema deve alterar a apresentação por meio de tokens semânticos, sem modificar a identidade de marca nem a estrutura dos componentes. A preferência de tema é uma configuração de experiência do usuário, não uma identidade paralela.
