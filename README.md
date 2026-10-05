# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Paleta Opaline Calcite: `#f4f4f6`, `#e7e7e7`, `#d2d2d4`, `#ff634a`, `#dddcdb`, `#fd7b41`, `#edbf9b` e `#3c4044`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#3c4044` com hover `#ff634a` no tema claro e `#edbf9b` com hover `#fd7b41` no tema escuro;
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
- Variante de paleta `opaline-calcite`: `v0.0.6`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Paleta: https://www.figma.com/resource-library/website-color-schemes/#color-scheme-44-opaline.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
