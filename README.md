# AIO Money

> **STATUS (2026-12-12): placeholder de identidade/governanca — nenhum
> codigo de produto neste repo.** As decisoes canonicas vivem no Notion
> (DOC-07 Prompt Mestre, ADM-REG-001, ADM-ARQ-001) e os blockers B-03/B-04
> seguem abertos: verificar o estado atual neles antes de qualquer
> implementacao. Este README foi resgatado da branch
> `docs/readme-project-identity-2026-11-27` (`673f3d8…`, preservada);
> ver [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
> (Opcoes A/B/C e plano faseado) e [`docs/operations/backlog.md`](docs/operations/backlog.md).
> Verificacao: `npm run verify` (gate estrutural; sem testes de produto,
> porque nao ha produto).

**Official project name:** AIO Money  
**Portfolio:** AIO Digital Office  
**Repository:** GitHub `wfjajara/aiomoney` — currently public (verified
2026-12-13); a visibility decision is tracked in
`docs/operations/backlog.md`  
**Project language:** Brazilian Portuguese (PT-BR)

AIO Money is an independent product and project in the AIO portfolio. It must remain distinct from HUMANOVA and from shared AIO operating infrastructure.

## Project purpose

The project maintains its own product identity, requirements, architecture, financial/business rules, decisions, documentation, and evidence. The canonical operational project record and reconciliation history are maintained in the AIO Money Notion workspace.

This Git repository is a code and engineering workspace. It does not automatically become the canonical source for project decisions, financial records, business data, or operational documentation.

## Canonical project references

The current project workspace identifies these principal records:
- **DOC-07 — Prompt Mestre Completo do AIO Money:** product and project context.
- **DOC-00 — Índice Mestre de Trabalho e Fontes Canônicas:** document and source index.
- **ADM-REG-001 — Registro Mestre:** decisions, changes, and reconciliation history.
- **ADM-ARQ-001 — Arquitetura Documental:** documented project architecture.

Consult the current Notion records before changing project behavior or treating a document/version as canonical. Preserve historical versions and unresolved conflicts; do not infer equivalence or synchronization.

## Reconciliation and evidence status

The project workspace records unresolved reconciliation and validation items, including historical B-03/B-04 blockers and differences between candidate and canonical document versions. The status of those items must be checked against the latest project records before any implementation or release decision.

A previous project snapshot recorded:
- evidence takes precedence over declared status;
- candidate versions are not promoted to canonical without explicit evidence and approval;
- external parity and synchronization must not be claimed without readback;
- runtime, database, and user-validation results must be tied to their exact evidence.

These are integrity rules, not claims that the current codebase has passed tests or is production-ready.

## Repository working rules

- Preserve source history, IDs, provenance, and version lineage.
- Keep AIO Money separate from HUMANOVA and other portfolio ventures.
- Do not import legacy archives or external project packages as canonical code without provenance review.
- Never commit secrets, credentials, personal financial data, or live customer records.
- Distinguish APPROVED, IMPLEMENTED, TESTED, VERIFIED, and SYNCED.
- A successful build or test does not by itself establish product acceptance or financial correctness.
- No external integration, paid service, production deployment, or irreversible change is authorized by this README.

## Repository layout and verification

The default branch contains this identity/governance README plus the
AIOX-standard documentation surface (see
[`docs/README.md`](docs/README.md) index): living operations docs
(backlog, verification, env baseline, AIOX runtime), architecture,
security model, the structural gate `npm run verify`
(`scripts/verify.mjs`, Node 24), and GitHub CI. There is still no
product code, test suite, or lint target — by design, until the
Notion→ADR gate above. Further source-code and artifact
reconciliation must be documented separately, with file-level
provenance and evidence. Do not infer that historical project
documents, workbooks, SQLite databases, or ZIP archives have been
imported into this repository.
