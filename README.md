# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Paleta Whimsical Serenade: tema claro com `#9381ff`, `#b8b8ff`, `#f8f7ff`, `#f0f2f2` e `#ffffff`; tema escuro com `#0b132b`, `#1c2541` e `#3a506b`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#3a506b` com hover `#0b132b` no tema claro e `#b8b8ff` com hover `#f8f7ff` no tema escuro;
- Montserrat para títulos, Inter para interface/corpo e JetBrains Mono para dados técnicos;
- Ícones Lucide (subset local dos SVG nodes para manter o demo autocontido);
- Componentes sem borda por padrão; bordas apenas em exceções semânticas, como `Button` outline;
- Radius alto, com elementos de ação/seleção e busca em formato pill;
- Sombras discretas para separar superfícies;
- Sidebar com hover `ghost` e rolagem interna clean;
- Estados selecionados no tema escuro usam contraste reforçado em tabs e itens ativos da sidebar;
- Toasts semânticos para sucesso, informação, aviso e erro.

A especificação completa está em `DESIGN_SYSTEM.md`.

## Versionamento

- Projeto: `v0.3.0`;
- Variante de paleta `whimsical-serenade`: `v0.0.4`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Paleta clara: https://coolors.co/palette/9381ff-b8b8ff-f8f7ff;
- Paleta escura: https://coolors.co/palette/0b132b-1c2541-3a506b.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
