# Design System Demo

Demonstração em React + Tailwind CSS de um Design System reutilizável para interfaces web.

## Diretrizes aplicadas

- Variante Uber: preto `#000000`, branco `#ffffff`, neutros `#333333`, `#545454`, `#6b6b6b`, `#b3b3b3`, `#f7f7f7` e azul funcional `#276ef1`;
- Temas `Claro`, `Escuro` e `Sistema` em menu suspenso somente com ícones, preservando acessibilidade, persistência da preferência e acompanhamento em tempo real de `prefers-color-scheme` no modo Sistema;
- Links: preto com hover `#333333` no tema claro; branco com hover cinza no tema escuro; `#276ef1` fica reservado a foco e estados funcionais;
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
- Variante de paleta `uber`: `v0.0.4`.

## Origens

- Ícones: https://lucide.dev/icons/;
- Uber Brasil: https://www.uber.com/br/pt-br/;
- Uber Base: https://base.uber.com/.

## Execução

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
