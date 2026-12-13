# Backlog operacional - aiomoney

Documento vivo de pendencias (padrao P1 do `aio-setup-playbook/aiox/repo-structure-standard.md`).
Criado pelo ciclo diario `repo-maintainer` em 2026-12-12 (correcao documental segura, sem mudanca de produto).

## Daily inspection 2026-12-12 (repo-maintainer)

- Inspected: branch `main` sync 0/0, working tree clean, sem stash/conflitos, `.env` nao rastreado, ultimo commit `21404d2`. (Snapshot da inspecao diaria; HEAD avancou para `4512bfc` no mesmo dia — o proprio commit deste backlog — e o estado atual esta no corrigendum/revisao abaixo.)
- **MEDIA - estrutura P0/P1 ausente**: sem `docs/README.md`, `docs/operations/*` (alem deste arquivo), `CHANGELOG.md`, `LICENSE`, `.editorconfig`, `.nvmrc`, `scripts/verify.*` e workflow de CI. Repo contem essencialmente runtime AIOX instalado + `README.md`/`SECURITY.md`/`CONTRIBUTING.md` da varredura de governanca. Estruturacao em onda propria, com aprovacao do CEO.
- **MEDIA - README stub**: `README.md` contem apenas o titulo `# aiomoney` (sem papel, quickstart ou links). Expandir na onda de estruturacao, sem inventar conteudo de produto.
- **BAIXA**: branches remotas Dependabot (health-dashboard vendorizado) sinalizadas; triagem exige aprovacao explicita.
- **ALTA (externa, herdada do runtime vendorizado)**: alertas Dependabot no snapshot `.aiox-core/` — tratar via upgrade do snapshot/bind, nao por edicao manual de lockfile vendorizado sem validacao.

## Pendente

- [x] **MEDIA** Onda de estruturacao P0/P1 adaptada (CEO autorizou 2026-12-12): placeholder de identidade declarado + docs index/operations/architecture, CHANGELOG, LICENSE, .editorconfig/.nvmrc/.gitattributes, `scripts/verify.mjs`. Ver revisao abaixo.
- [x] **MEDIA** `README.md` expandido a partir de fonte existente (graft guardado do README de identidade da branch docs `673f3d8…`, preservada; sem inventar conteudo de produto).
- [ ] **BAIXA** Triar branches Dependabot remotas antigas.

## Revisao multi-lente 2026-12-12 (raio-x)

- Inventario/auditoria/revisao em `docs/reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md`; plano (Opcoes A/B/C, fases 0-3) em `docs/architecture/ARCHITECTURE.md`.
- **Discovery principal:** zero codigo de produto em qualquer ref/historico; a intencao AIO Money existe so no README da branch docs nao merged (canonico no Notion, blockers B-03/B-04). Decisao adotada: **Opcao A** (placeholder honesto de identidade) — bootstrap (B) so pos-gate Notion→ADR; consolidacao (C) rejeitada por contradizer a identidade independente declarada.
- Corrigido: tag `preservation/2026-12-12-pre-identity` (`4512bfc…`) pushada; README de identidade resgatado com header de status (branch `673f3d8…` preservada, PR #1 draft segue p/ triagem); `.gitignore` de credenciais/Python, `.env.example` anotado como vendor (18 chaves classificadas + variaveis opcionais dos hooks proprios em env-baseline), gate estrutural `npm run verify` + `ci.yml`, Node 24 (tooling), `dependabot.yml` agrupado, `.gitattributes`/`.editorconfig`, `core-config.yaml` Windows, CONTRIBUTING com gate real (alegacao de billing removida: nao ha workflow custom p/ ser bloqueado), SECURITY nomeando `main`, refs locais reconciliadas via `fetch --prune`.
- **Dependabot (externa):** 64 alertas nos manifests vendorizados (1 critical so em devDep do health-dashboard; prod-only = 0 critical) e 14 PRs abertos; audit fix nao-breaking do health-dashboard em commit proprio.
- **Decisoes CEO:** gate Notion (DOC-07/ADM-REG-001/ADM-ARQ-001 + resolver B-03/B-04 e candidato×canonico) antes de qualquer regra financeira; destino do PR #1 draft; plano p/ protection/secret-scanning; LICENSE definitiva; idioma do README (texto EN declara PT-BR — editorial pendente, nao reescrito nesta onda).
- **Nunca na rotina:** implementar regra financeira sem o gate; tratar dashboard vendorizado como produto; afirmar paridade/sync com o Notion sem readback; editar vendor L1/L2 (exceto L3 + audit fix lockfile-only).

## Baseline

- 2026-12-12: inspecao somente-leitura + este backlog. Nenhum teste/verify disponivel; nenhuma logica de produto alterada.

## Registro 2026-12-13 (onda estate - manutencao)

- [x] **Secret scanning + push protection + Dependabot security updates habilitados** no GitHub (security_and_analysis = enabled nos tres) e Dependabot alerts ativados - ver padrao em aio-setup-playbook/aiox/repo-structure-standard.md (secao seguranca de repositorio).
- [x] **PRs draft obsoletos de 2026-11-27 fechados como superseded** quando aplicavel (conteudo ja incorporado em main); nenhum merge forcado.
- [x] **Correcoes seguras desta onda** aplicadas e verificadas localmente (verify ALL OK onde existe).
