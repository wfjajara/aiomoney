# Architecture — aiomoney

Documento vivo de arquitetura. Decisões datadas futuras ficam em
`docs/reports/YYYY-MM-DD-<slug>.md` (hoje só a exceção declarada em
`docs/reports/README.md`: o relatório de 2026-12-12 foi removido da
árvore por segurança em 2026-12-13 — `abe95f1`/`9db5abc` — e permanece
apenas no histórico git, `bc4753e`). Este arquivo descreve o estado
atual, as opções avaliadas e o plano adotado.

## O que o repo e (realidade verificada)

Um **placeholder de identidade/governanca** do AIO Money: repositorio
(atualmente **publico** no GitHub, verificado via API em 2026-12-13 —
decisao de visibilidade registrada no backlog) com zero codigo de
produto (em `main`, em qualquer branch e em todo o
historico). A intencao do produto existe por escrito no README de identidade
(resgatado p/ `main` nesta onda; branch de origem preservada) e, como
canonico operacional, no Notion (DOC-07 Prompt Mestre, DOC-00, ADM-REG-001,
ADM-ARQ-001), com blockers de reconciliacao B-03/B-04 abertos e divergencia
candidato × canonico nao resolvida. Regra de integridade do proprio projeto:
build/teste vem bem-sucedido **nao** estabelece correcao financeira, e nada
dos arquivos historicos (documentos/SQLite/ZIP) foi importado p/ ca.

## Opcoes avaliadas (raio-x 2026-12-12)

| Opcao | Resumo | Veredito |
|---|---|---|
| **A — Placeholder de identidade (docs-only)** | Assumir o estado real: workspace AIOX + registro de identidade; sem codigo de produto ate gate de decisao. | **Adotada.** Honesta, reversivel em poucos commits, preserva a separacao de HUMANOVA e nao inventa regra financeira. |
| B — Bootstrap imediato do produto financeiro | Scaffoldar app + dominio + primeira fatia vertical agora. | Rejeitada por ora: canonico no Notion com B-03/B-04 abertos e versoes conflitantes — bootstrap hoje inventaria regra financeira, o que a propria identidade do projeto proibe. Vira destino pos-gate. |
| C — Consolidar/arquivar em outro repo AIO | Encerrar este repo e tocar o AIO Money em hospedeiro do portfolio. | Rejeitada: contradiz a unica intencao declarada (produto independente, distinto de HUMANOVA e da infra compartilhada) sem evidencia de revogacao no Notion. |

## Plano adotado (fases gateadas, reversiveis)

- **Fase 0 — Congelar (aplicada 2026-12-12):** baseline `main@4512bfc`
  preservada pela tag `preservation/2026-12-12-pre-identity`; inventa-
  rio completo no relatorio da rodada (hoje apenas no historico git
  `bc4753e`; removido da arvore por seguranca em 2026-12-13 — ver
  `docs/reports/README.md`).
- **Fase 1 — Resgatar a identidade (aplicada 2026-12-12):** README de
  identidade da branch docs (`673f3d8…`, merge-tree limpo, diff so no
  README) graftado p/ `main` com header de status de placeholder; branch
  e PR #1 draft preservados p/ triagem do CEO. Rollback: revert do commit.
- **Fase 2 — P0/P1 minimo verificavel (aplicada 2026-12-12):** docs
  index/operations/architecture, CHANGELOG, LICENSE, `.editorconfig`/
  `.nvmrc`/`.gitattributes`, `scripts/verify.mjs` de invariantes de
  placeholder + `ci.yml`; CONTRIBUTING com o gate real.
- **Fase 3 — Gate de decisao (CEO + readback do Notion):** evidenciar
  DOC-07/ADM-REG-001/ADM-ARQ-001, resolver B-03/B-04 e a divergencia
  candidato × canonico; so entao ADR (em `docs/decisions/`, lar unico
  ja declarado) decide B (bootstrap: codigo so em
  `src/`/`app/` proprios, testes antes da primeira regra financeira) ou
  revisita C. Nenhuma integracao externa paga, Supabase ou dado
  financeiro real antes do ADR.

## Invariantes a preservar

- Nenhuma regra financeira e implementada sem o gate Notion→ADR.
- Canonico de decisoes e o Notion; paridade/sync so com readback explicito.
- AIO Money permanece distinto de HUMANOVA e da infra AIO compartilhada.
- Nunca commitar segredos ou dados financeiros pessoais/reais.
- Runtime vendored nao se edita a mao (exceto flags L3 + audit fix lockfile).
