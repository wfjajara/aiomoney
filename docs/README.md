# Docs index — aiomoney

## Estado honesto

Placeholder de identidade/governança do AIO Money. Sem código de produto,
sem suíte. As decisões canônicas vivem no Notion (DOC-07, DOC-00,
ADM-REG-001, ADM-ARQ-001 — canônico fora do Git; não duplicar conteúdo
aqui); blockers B-03/B-04 abertos.

## Operação / status

- [Backlog / pendências](operations/backlog.md)
- [Verification (gate estrutural)](operations/verification.md)
- [Environment baseline](operations/env-baseline.md)
- [AIOX runtime policy](operations/aiox-runtime.md)

## Arquitetura

- [Architecture](architecture/ARCHITECTURE.md) — opções avaliadas (A/B/C),
  plano em fases gateadas e invariantes financeiras.
- Futuro lar único de ADRs: `decisions/` (índice em
  [decisions/README.md](decisions/README.md); zero ADRs até o gate
  Notion→ADR).

## Segurança

- [Security model](security/README.md) — regras de nunca-expor e invariante
  financeira (design); reporte de vulnerabilidade em
  [../SECURITY.md](../SECURITY.md).

## Reports

- [Reports (exceção declarada)](reports/README.md) — evidência datada
  futura em `reports/YYYY-MM-DD-<slug>.md`; o relatório de 2026-12-12 foi
  removido da árvore por segurança (2026-12-13) e não é restaurado aqui.

## Fora de docs/

- [README raiz (identidade do projeto)](../README.md) — resgatado da branch
  `docs/readme-project-identity-2026-11-27` (`673f3d8…`, preservada).
- [SECURITY (reporte de vulnerabilidade)](../SECURITY.md)
- [CHANGELOG](../CHANGELOG.md) · [CONTRIBUTING](../CONTRIBUTING.md) ·
  [LICENSE](../LICENSE)
- Aviso: `.aiox-core/` e os espelhos de agentes/skills são runtime
  vendorizado (L1/L2) — não são o produto; não editar à mão. O
  health-dashboard em `.aiox-core/` é ferramenta do framework, não o
  AIO Money.

## Convenção

`operations/` = fonte viva; `reports/` = evidência datada
(não reescrever, só acrescentar novos reports).
