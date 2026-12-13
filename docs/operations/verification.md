# Verification — aiomoney

> Gate estrutural apenas; nenhuma verificação de correção financeira existe ou é afirmada.

## Comandos

```bash
npm run verify              # gate estrutural (estrutura + encoding + higiene git)
node scripts/verify.mjs     # equivalente direto
```

## O que o verify cobre

- Arquivos obrigatorios do padrao P1 existem.
- Guards de identidade: o README nao pode voltar ao stub de 1 linha, mantem
  a declaracao de placeholder e a referencia ao canonico DOC-07 do Notion.
- Docs vivas decodificam em UTF-8 estrito e sem mojibake de acento perdido.
- `.env` nao rastreado pelo git.

## O que o verify NAO cobre (honesto)

- Testes/lint/build de produto: **nao existem** — nao ha codigo proprio.
  Nenhuma regra financeira pode ser considerada verificada por este gate;
  a propria identidade do projeto registra que build/teste verde nao
  estabelece correcao financeira.
- Paridade com o Notion: nao coberta e nao afirmada sem readback explicito
  (DOC-07/ADM-REG-001/ADM-ARQ-001 vivem fora deste repo).
- O health-dashboard vendorizado e ferramenta do framework; nao e o produto.
- CI remota custom: workflow criado nesta onda; nao reportar "CI verde"
  sem run executada observada (antes desta onda nao havia workflow algum
  neste repo — a alegacao de billing era inaplicavel aqui).

## Baseline registrada

- 2026-12-12 (raio-x): 1.519 arquivos rastreados, todos UTF-8 estrito valido
  (0 BOM, 0 mojibake em bytes); index uniformemente LF. Runtime oficial de
  tooling: Node 24 (`.nvmrc`).
- Baseline congelada: tag `preservation/2026-12-12-pre-identity` =
  `4512bfce2c5fd7c8e3a38e30a8dad1a1fa433171`.
- 2026-12-13 (organizacao repo-a-repo): verify required completo (incl. `.gitattributes`/`.gitignore`/`CODEOWNERS`), `engines.node` alinhado ao pin 24 do `.nvmrc`, CI sem filtro `paths:`; `node scripts/verify.mjs` ALL OK local (HEAD base `8c7bda1`).
