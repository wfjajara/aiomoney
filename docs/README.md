# Docs index — aiomoney

> Estado honesto: **placeholder de identidad/governanca do AIO Money**.
> Sem codigo de produto, sem suite. As decisoes canonicas vivem no Notion
> (DOC-07, DOC-00, ADM-REG-001, ADM-ARQ-001 — canonico fora do Git; nao
> duplicar conteudo aqui); blockers B-03/B-04 abertos.

## Segurança
- [Security model](security/README.md) — regras de nunca-expor e invariante financeira (design); reporte de vulnerabilidade em [../SECURITY.md](../SECURITY.md).

## Operacao / status
- [Backlog / pendencias](operations/backlog.md)
- [Verification (gate estrutural)](operations/verification.md)
- [Environment baseline](operations/env-baseline.md)
- [AIOX runtime policy](operations/aiox-runtime.md)

## Arquitetura
- [Architecture](architecture/ARCHITECTURE.md) — opcoes avaliadas (A/B/C),
  plano em fases gateadas e invariantes financeiras.

## Reports (historicos, ponto-no-tempo)
- [Review 2026-12-12 — inventario/auditoria/revisao](reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md)

## Fora de docs/
- [README raiz (identidade do projeto)](../README.md) — resgatado da branch
  `docs/readme-project-identity-2026-11-27` (`673f3d8…`, preservada).
- [SECURITY (reporte de vulnerabilidade)](../SECURITY.md)
- [CHANGELOG](../CHANGELOG.md) · [CONTRIBUTING](../CONTRIBUTING.md)
- Aviso: `.aiox-core/` e os espelhos de agentes/skills sao runtime
  vendorizado (L1/L2) — nao sao o produto; nao editar a mao. O
  health-dashboard em `.aiox-core/` e ferramenta do framework, nao o AIO Money.

> Convencao: `operations/` = fonte viva; `reports/` = evidencia datada
> (nao reescrever, so acrescentar novos reports).
