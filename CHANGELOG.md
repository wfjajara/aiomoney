# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
This repository has no tags or releases yet (the preservation tag is not a
release); entries below are seeded from git history headlines only (no
invented backfill).

## [Unreleased]

### Added
- Structure wave (P0/P1 adapted to a declared identity placeholder): docs
  index, operations docs (backlog with 2026-12-12 review, verification,
  env-baseline with the 18-key classification, aiox-runtime), architecture
  doc (options A/B/C, gated phases 0-3), formal 2026-12-12 inventory/audit/
  review report (removed from the tree for security on 2026-12-13,
  commits `abe95f1`/`9db5abc`; preserved in git history `bc4753e` — see
  `docs/reports/README.md` declared exception),
  CHANGELOG, LICENSE, .editorconfig/.nvmrc/.gitattributes,
  `scripts/verify.mjs` structural gate (incl. non-stub placeholder + DOC-07
  guards), minimal tooling `package.json`, `.github/workflows/ci.yml`,
  `.github/dependabot.yml`.

### Changed
- Estate maintenance cycle 2026-12-13 (branch
  `fix/maintenance-estate-2026-12-13`, three read-only AIOX lenses):
  `docs/README.md` reordered to the 7-section estate template;
  `docs/operations/backlog.md` restructured to estate format (Estado
  atual / Registro datado / Pendente externo); `docs/reports/README.md`
  declared exception and `docs/decisions/README.md` ADR home added;
  `scripts/verify.mjs` hardened to the estate MUST-FAIL list (required
  surface incl. security/reports/decisions, index links + section
  order, URL-aware mojibake/U+FFFD, tracked-secret denylist,
  empty-secret `.env.example` assertion, backlog format, duplicate
  ADR ids) with planted negative tests; `.env.example` product block +
  exact AIOX/tooling separator; CI actions SHA-pinned; stale remote
  Dependabot branches triaged (18 stale refs: 11 deleted on the
  remote, 7 already absent remote-side; open PRs were 0).
- Visibility wording aligned to verified reality: the repository is
  currently public on GitHub (API-checked 2026-12-13) although prior
  texts declared it private; the decision is tracked as external
  pending in the backlog (no visibility change in this cycle).
- README rescued from the identity branch `docs/readme-project-identity-2026-11-27`
  (`673f3d85ef599dffe6806eb26261aabf4ba2b6f9`, preserved) onto `main`, with a
  placeholder-status header (canonical records in Notion DOC-07/ADM-REG-001;
  blockers B-03/B-04 open). No product content invented; the branch itself was
  not merged or deleted.
- Preservation tag `preservation/2026-12-12-pre-identity` =
  `4512bfce2c5fd7c8e3a38e30a8dad1a1fa433171` pushed before the wave.

### Fixed
- CONTRIBUTING now names `main` and the real verify gate (the previous
  tests/lint/checks wording had nothing to run; the billing caveat was
  inapplicable with zero custom workflows). SECURITY names `main`.
- `.env.example` annotated as vendor template (own code uses zero product
  vars; optional hook vars documented in env-baseline).
- `.gitignore`: `.env.*` (except example), credential files, Python caches,
  `coverage/`.
- `core-config.yaml` Windows settings (docker_mcp/coderabbit off).
- Stale local refs reconciled via `git fetch --prune`.
- Dead link to the security-removed 2026-12-12 review report removed
  from `docs/README.md` (declared exception in `docs/reports/README.md`);
  stale backlog wording ("agrupado", Baseline section, undated items)
  superseded by the estate-format restructure. Financial-dump patterns
  (`*.db`, `*.sqlite*`, `*.zip`, `*.ofx`, `*.qif`) added to `.gitignore`.

### Known limitations (tracked in docs/operations/backlog.md)
- No product code, tests, or lint exist by design (identity placeholder).
- No financial rule may be implemented before the Notion→ADR gate (B-03/B-04).
- 30 open Dependabot alerts in vendored manifests (recount 2026-12-13);
  upstream `aio-framework` triage pending.
- Repository visibility (public vs declared private) awaits owner decision.
