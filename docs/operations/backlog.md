# Backlog operacional - aiomoney

Documento vivo de pendências (formato estate do
`aio-setup-playbook/aiox/repo-structure-standard.md`: `Estado atual` único
e mutável no topo, `Registro datado` append-only com o mais recente
primeiro, `Pendente (externo)` ao fim).

## Estado atual

- **Data:** 2026-12-13 (ciclo de manutenção estate, branch
  `fix/maintenance-estate-2026-12-13`).
- **Gate local:** `node scripts/verify.mjs` ALL OK neste ciclo, incluindo
  checagens negativas plantadas e removidas (ver Registro datado).
- **CI:** última run observada via `gh` antes deste ciclo —
  run `49171460631`, conclusion `success`, HEAD `abe04a5`,
  2026-12-13T22:17:32Z. Nenhuma alegação de CI verde sem run id citado.
- **Bloqueios externos:** gate Notion B-03/B-04 aberto (nenhuma regra
  financeira sem o gate); visibilidade do repo divergente da declarada —
  ver `Pendente (externo)`.
- **Dependabot (vendor):** 30 alertas abertos recontados via API em
  2026-12-13 (escopo vendor `.aiox-core/`; substitui a contagem antiga
  de 64 registrada em 2026-12-12).

## Registro datado

### 2026-12-13 — ciclo de manutenção estate (três lentes AIOX)

Auditoria somente-leitura em paralelo (arquitetura, segurança, QA/DevOps),
aplicação centralizada do escopo seguro-agora. Achados: 0 CRÍTICA;
ALTA link morto para o report removido por segurança + repo público
declarado privado; verify cego aos itens obrigatórios do estate.

- [x] **ALTA** Exceção declarada de reports criada em
  `docs/reports/README.md` (report 2026-12-12 removido da árvore por
  segurança em `abe95f1`/`9db5abc`; conteúdo preservado no histórico git
  `bc4753e`, não restaurado). Referências anotadas em
  `docs/architecture/ARCHITECTURE.md`, `CHANGELOG.md` e neste backlog.
- [x] **ALTA** `scripts/verify.mjs` endurecido: paths obrigatórios
  `docs/security/README.md`, `docs/reports/README.md`,
  `docs/decisions/README.md`; raiz derivada do script; links do índice
  (`operations/backlog.md`, `operations/verification.md`, `SECURITY.md`)
  e ordem das 7 seções de `docs/README.md`; U+FFFD/mojibake ignorando
  URLs; denylist de segredos rastreados (`.env*` exceto `.env.example`,
  `*.pem`, `*.key`, `credentials.json`, `.npmrc`); chaves secretas de
  `.env.example` devem estar vazias; IDs de ADR duplicados; formato
  deste backlog (sem seção `Baseline` proibida). Checagens negativas
  plantadas (report ausente, `.env.local` rastreado, mojibake) falharam
  como esperado e foram removidas.
- [x] **MÉDIA** `docs/README.md` reordenado ao template estate de 7 seções
  (Estado honesto, Operação/status, Arquitetura, Segurança, Reports,
  Fora de docs/, Convenção) com headings reais.
- [x] **MÉDIA** Este backlog reestruturado ao formato estate (Estado atual /
  Registro datado / Pendente externo); seção `Baseline` removida
  (conteúdo dobrado no registro datado e no Estado atual).
- [x] **MÉDIA** Lar único de ADRs declarado em `docs/decisions/README.md`
  (índice vazio; zero ADRs até o gate Notion→ADR).
- [x] **MÉDIA** `.env.example`: bloco-produto (zero variáveis de produto)
  primeiro e separador exato
  `# === AIOX/tooling (NOT used by this application) ===` antes do
  template vendor. Poda de chaves zero-uso segue pendente no gate
  (ver Pendente externo).
- [x] **MÉDIA** `.gitignore`: padrões locais de dado financeiro/artefato
  (`*.db`, `*.sqlite*`, `*.zip`, `*.ofx`, `*.qif`) com comentário —
  o repo nunca deve receber dumps financeiros (ver
  `docs/security/README.md`).
- [x] **MÉDIA** `README.md` raiz: seção de layout/verificação com
  ponteiros para `docs/`; parágrafo final corrigido (a estrutura
  rastreada hoje vai além do README de identidade).
- [x] **ALTA (wording)** Divergência de visibilidade corrigida nos textos:
  repo consta **público** via API GitHub em 2026-12-13, embora
  `README.md`/`LICENSE`/`SECURITY.md`/`ARCHITECTURE.md` declarassem
  privado. Textos alinhados à realidade verificada; a decisão de
  visibilidade segue em `Pendente (externo)`.
- [x] **BAIXA** Actions pinadas por SHA em `.github/workflows/ci.yml`
  (`actions/checkout` e `actions/setup-node`, com comentário `# v7`;
  Dependabot `github-actions` propõe bumps). `permissions:` e
  `timeout-minutes` já estavam mínimos.
- [x] **BAIXA** Triagem de branches remotas Dependabot antigas concluída:
  18 refs remotas obsoletas triadas — 11 deletadas no remoto (10
  `dependabot/*` de PRs já fechados +
  `security/private-audit-docs-2026-12-13` do PR #29 já mergeado) e 7 já
  ausentes no remoto (apenas refs locais pruneadas via fetch);
  PRs abertos conferidos = 0 antes da deleção. Restam no remoto apenas
  `main` e a branch preservada abaixo. A branch
  `docs/readme-project-identity-2026-11-27` permanece preservada por
  declaração (destino em `Pendente (externo)`).
- [x] **BAIXA** Precisões de wording: `docs/operations/aiox-runtime.md`
  (Dependabot weekly/limite 3 sem bloco `groups:`; `package.json` é
  tooling-only) e link ao perfil de máquina em
  `docs/operations/env-baseline.md`.
- [x] **MÉDIA** Secret scanning + push protection + Dependabot security
  updates habilitados no GitHub (`security_and_analysis = enabled` nos
  três) e Dependabot alerts ativados — evidência via API na lente de
  segurança de 2026-12-13 (0 alertas de secret-scanning abertos);
  padrão em `aio-setup-playbook/aiox/repo-structure-standard.md`
  (seção segurança de repositório).
- [x] **MÉDIA** PRs draft obsoletos de 2026-11-27 fechados como superseded
  quando aplicável (conteúdo já incorporado em `main`); nenhum merge
  forçado.

### 2026-12-12 — inspeção diária `repo-maintainer` e onda de estruturação

- Inspected: branch `main` sync 0/0, working tree clean, sem
  stash/conflitos, `.env` não rastreado, último commit `21404d2`
  (snapshot da inspeção; HEAD avançou para `4512bfc` no mesmo dia — o
  próprio commit deste backlog — e o estado atual está no topo).
- [x] **MÉDIA** Estrutura P0/P1 ausente em 2026-12-12 (`docs/README.md`,
  `docs/operations/*`, `CHANGELOG.md`, `LICENSE`, `.editorconfig`,
  `.nvmrc`, `scripts/verify.*`, CI) — resolvida pela onda de
  estruturação adaptada abaixo (autorização do CEO em 2026-12-12).
- [x] **MÉDIA** `README.md` stub de 1 linha — resolvido pelo resgate do
  README de identidade (ver abaixo).
- [x] **MÉDIA** Onda de estruturação P0/P1 adaptada (CEO autorizou
  2026-12-12): placeholder de identidade declarado + docs
  index/operations/architecture, CHANGELOG, LICENSE,
  .editorconfig/.nvmrc/.gitattributes, `scripts/verify.mjs`.
- [x] **MÉDIA** `README.md` expandido a partir de fonte existente (graft
  guardado do README de identidade da branch docs `673f3d8…`,
  preservada; sem inventar conteúdo de produto).
- Revisão multi-lente 2026-12-12 (raio-x): inventário em
  `docs/reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md` na época —
  **arquivo removido da árvore por segurança em 2026-12-13**
  (`abe95f1`/`9db5abc`), preservado no histórico git (`bc4753e`);
  exceção declarada em `docs/reports/README.md`. Plano (Opções A/B/C,
  fases 0-3) em `docs/architecture/ARCHITECTURE.md`.
- Discovery principal: zero código de produto em qualquer ref/histórico;
  a intenção AIO Money existe só no README da branch docs não merged
  (canônico no Notion, blockers B-03/B-04). Decisão adotada: **Opção A**
  (placeholder honesto de identidade) — bootstrap (B) só pós-gate
  Notion→ADR; consolidação (C) rejeitada por contradizer a identidade
  independente declarada.
- Corrigido em 2026-12-12: tag `preservation/2026-12-12-pre-identity`
  (`4512bfc…`) pushada; README de identidade resgatado com header de
  status (branch `673f3d8…` preservada); `.gitignore` de
  credenciais/Python, `.env.example` anotado como vendor (18 chaves
  classificadas + variáveis opcionais dos hooks próprios em
  env-baseline), gate estrutural `npm run verify` + `ci.yml`, Node 24
  (tooling), `dependabot.yml` semanal, `.gitattributes`/`.editorconfig`,
  `core-config.yaml` Windows, CONTRIBUTING com gate real (alegação de
  billing removida: não há workflow custom para ser bloqueado), SECURITY
  nomeando `main`, refs locais reconciliadas via `fetch --prune`.
- Baseline congelada 2026-12-12: tag
  `preservation/2026-12-12-pre-identity` =
  `4512bfce2c5fd7c8e3a38e30a8dad1a1fa433171` (1.519 arquivos rastreados,
  UTF-8 estrito válido, índice LF).
- Decisões CEO registradas em 2026-12-12 (movidas para
  `Pendente (externo)` abaixo): gate Notion (DOC-07/ADM-REG-001/
  ADM-ARQ-001 + resolver B-03/B-04 e candidato×canônico) antes de
  qualquer regra financeira; destino do PR #1 draft; plano para
  protection/secret-scanning; LICENSE definitiva; idioma do README
  (texto EN declara PT-BR — editorial pendente, não reescrito nesta
  onda).
- Nunca na rotina: implementar regra financeira sem o gate; tratar
  dashboard vendorizado como produto; afirmar paridade/sync com o
  Notion sem readback; editar vendor L1/L2 (exceto L3 + audit fix
  lockfile-only).

## Pendente (externo)

- [ ] **ALTA** Decisão de visibilidade do repo: GitHub consta **público**
  (`visibility: PUBLIC`, verificado via API em 2026-12-13) contra a
  declaração anterior de privado. Próximo passo (CEO): tornar privado
  (`gh repo edit wfjajara/aiomoney --visibility private`) ou assumir o
  público e revisar `LICENSE`. Critério de conclusão: visibilidade via
  API conferindo com os textos. Não executado aqui: mudança de
  acesso/permissão é reservada ao CEO.
- [ ] **ALTA** Gate Notion→ADR: readback de DOC-07 / ADM-REG-001 /
  ADM-ARQ-001 no Centro do Projeto AIO Money, resolver B-03/B-04 e a
  divergência candidato×canônico; só então o primeiro ADR em
  `docs/decisions/` decide o bootstrap (Opção B, código só em `src/`
  próprio) ou revisita a Opção C. Critério: ADR ratificado + regra
  financeira com teste antes da primeira implementação.
- [ ] **MÉDIA** Branch protection em `main` + Private Vulnerability
  Reporting: hoje `GET /branches/main/protection` = 404, rulesets = []
  e PVR = disabled (API, 2026-12-13); `CODEOWNERS` existe mas não é
  imposto. Próximo passo (CEO): ruleset exigindo o check `ci.yml` e
  proibindo force-push; `PUT .../private-vulnerability-reporting` e
  apontar `SECURITY.md` para `/security/advisories/new`. Critério:
  API retorna ruleset/PVR ativos.
- [ ] **MÉDIA** Alertas Dependabot vendor (30 abertos recontados em
  2026-12-13, manifests sob `.aiox-core/`): tratar no repo-fonte
  (`aio-framework`) via upgrade do snapshot; não editar lockfiles
  vendorizados à mão nem abrir PR por cópia. Critério: contador de
  alertas do repo zerado ou dispensado como ruído de cópia com
  justificativa registrada.
- [ ] **BAIXA** Destino da branch preservada
  `docs/readme-project-identity-2026-11-27` (PR #1 draft já encerrado
  em ondas anteriores; PRs abertos = 0 em 2026-12-13): CEO decide
  manter como preservação ou deletar. Critério: decisão registrada
  aqui com data.
- [ ] **BAIXA** Poda das chaves zero-uso de `.env.example`
  (`CONTEXT7_API_KEY`, `N8N_WEBHOOK_URL`, `SENTRY_DSN`, `AIOX_VERSION`
  conforme `docs/operations/env-baseline.md`) junto ao gate de
  arquitetura; idioma do `README.md` raiz (declara PT-BR, corpo EN) é
  revisão editorial do CEO. Critério: `.env.example` só com chaves de
  consumidor real.
- [ ] **BAIXA** Secret-scanning estendido: `non_provider_patterns` e
  `validity_checks` constam `disabled` (API, 2026-12-13). Próximo
  passo: confirmar elegibilidade no plano e habilitar se disponível.
  Critério: API retorna os três recursos estendidos `enabled` ou
  inelegibilidade registrada.
