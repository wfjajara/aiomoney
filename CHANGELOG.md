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
  review report, CHANGELOG, LICENSE, .editorconfig/.nvmrc/.gitattributes,
  `scripts/verify.mjs` structural gate (incl. non-stub placeholder + DOC-07
  guards), minimal tooling `package.json`, `.github/workflows/ci.yml`,
  `.github/dependabot.yml`.

### Changed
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

### Known limitations (tracked in docs/operations/backlog.md)
- No product code, tests, or lint exist by design (identity placeholder).
- No financial rule may be implemented before the Notion→ADR gate (B-03/B-04).
- 64 open Dependabot alerts in vendored manifests; triage pending.
