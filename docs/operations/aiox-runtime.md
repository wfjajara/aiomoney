# AIOX runtime policy — aiomoney

- **Versao instalada:** 5.4.1 (`project-development`), instalada em
  2026-12-11 (commits `e049246` + sync de skills `21404d2`;
  `.aiox-core/version.json`).
- **Fonte:** Synkra AIOX (`aiox-core install --quiet --merge` + sync de
  skills do global). Snapshot copiado: 1.191 arquivos em `.aiox-core/` +
  322 arquivos de espelhos (`.claude/`, `.agents/`, `.codex/`, `.cursor/`,
  `.gemini/`, `.antigravity/`, `.kimi/`, `.github/agents/`). Drift entre
  espelhos ja observado — fonte unica declarada: `.aiox-core`; espelhos
  sao gerados, nao editar a mao.
- **Politica:** nao editar manualmente artefatos gerados do runtime;
  atualizar via AIOX. Conteudo proprio vai em `docs/`, `scripts/`,
  `.github/workflows/` (e, pos-gate, em `src/` proprio — nunca dentro de
  `.aiox-core/`).
- **Excecao L3 padronizada (2026-12-12):** flags do `core-config.yaml` para
  este Windows — `docker_mcp: false`, `coderabbit_integration: false`
  (mesmo padrao dos demais repos AIO).
- **Verificacao:** `type .aiox-core\version.json` (Windows) / conferir
  `version` e `mode`.
- **Deps do snapshot:** `.aiox-core` (26 alertas no GitHub) e
  health-dashboard (38, prod-only 3) sao escopo vendor — remediacao via
  upgrade do snapshot ou PRs Dependabot triados (`dependabot.yml` weekly,
  limite 3 PRs por ecossistema, sem bloco `groups:`); nunca merges
  individuais de lock vendorizado sem teste do runtime. O `package.json`
  da raiz e tooling-only (gate `verify`, zero dependencias de produto).
- **Nota:** `.aiox-core/product/` e definicao de produto do framework
  AIOX, nao do AIO Money — nao confundir.
