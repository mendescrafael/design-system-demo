# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Paleta Light Steel: `#f8f9fa`, `#e9ecef`, `#dee2e6`, `#ced4da`, `#adb5bd`, `#6c757d`, `#495057`, `#343a40` e `#212529`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#343a40` com hover `#212529` no tema claro e `#ced4da` com hover `#f8f9fa` no tema escuro;
- Montserrat para títulos, Inter para interface/corpo e JetBrains Mono para dados técnicos;
- Ícones Lucide (subset local dos SVG nodes para manter o demo autocontido);
- Componentes sem borda por padrão; bordas apenas em exceções semânticas, como `Button` outline;
- Radius alto, com elementos de ação/seleção e busca em formato pill;
- Sombras discretas para separar superfícies;
- Sidebar com hover `ghost` e rolagem interna clean;
- Estados selecionados no tema escuro usam contraste reforçado em tabs e itens ativos da sidebar;
- Estados selecionados usam `#212529` (`primary`) em menu, tabs e seletor de tema;
- Toasts semânticos para sucesso, informação, aviso e erro.

A especificação completa está em `DESIGN_SYSTEM.md`.

## Versionamento

- Projeto: `v0.3.0`;
- Variante de paleta `light-steel`: `v0.0.6`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Paleta: https://coolors.co/palette/f8f9fa-e9ecef-dee2e6-ced4da-adb5bd-6c757d-495057-343a40-212529.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
