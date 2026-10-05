# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Paleta Summer Ocean Breeze: `#e63946`, `#f1faee`, `#ffffff`, `#a8dadc`, `#457b9d` e `#1d3557`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#457b9d` com hover `#1d3557` no tema claro e `#a8dadc` com hover `#f1faee` no tema escuro;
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
- Variante de paleta `summer-ocean-breeze`: `v0.0.4`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Paleta: https://coolors.co/palette/e63946-f1faee-a8dadc-457b9d-1d3557.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
