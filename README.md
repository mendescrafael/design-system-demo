# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Paleta principal: `#131921`, `#232f3e`, `#ffd814`, `#ff9900`, `#febd69`, `#f0f2f2` e `#ffffff`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: `#2162a1` com hover `#0c3353` no tema claro e acentos quentes no tema escuro;
- Montserrat para títulos, Inter para interface/corpo e JetBrains Mono para dados técnicos;
- Ícones Lucide (subset local dos SVG nodes para manter o demo autocontido);
- Componentes sem borda por padrão; bordas apenas em exceções semânticas, como `Button` outline;
- Radius alto, com elementos de ação/seleção e busca em formato pill;
- Botões primários usam `#ff9900` (Marca); `#ffd814` permanece como acento/CTA complementar da paleta;
- Sombras discretas para separar superfícies;
- Sidebar com hover `ghost` e rolagem interna clean;
- Estados selecionados no tema escuro usam contraste reforçado em tabs e itens ativos da sidebar;
- Toasts semânticos para sucesso, informação, aviso e erro.

A especificação completa está em `DESIGN_SYSTEM.md`.

## Versionamento

- Projeto: `v0.3.0`;
- Variante de paleta `amazon`: `v0.0.8`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Paleta: https://www.amazon.com.br/.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
