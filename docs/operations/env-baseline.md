# Environment baseline — aiomoney

Fonte unica de ambiente deste repo. O `.env.example` anotado aponta para ca.
Perfil de maquina do owner: `aio-setup-playbook/profiles/wfjajara-windows.md`
(repo vizinho `aio-setup-playbook`; nao duplicar caminhos absolutos aqui).

## Codigo proprio

**Usa zero variaveis de ambiente de produto** — nao ha codigo de produto.
As unicas leituras em conteudo proprio rastreado sao dos hooks vendorizados
em `.claude/hooks/` (opcionais, nao-secretas): `GROK_WORKSPACE_ROOT`,
`CLAUDE_PROJECT_DIR`, `AIOX_ACTIVE_AGENT`, `AIOX_AGENT`, `ACTIVE_AGENT`,
`CLAUDE_AGENT_NAME`, `CLAUDE_CODE_AGENT`, `AIOX_CURRENT_AGENT`,
`GROK_ACTIVE_AGENT`. Nao precisam constar no `.env.example`.

## Classificacao das 18 chaves do template (censo 2026-12-12)

| Grupo | Chaves |
|---|---|
| Referenciadas so pelo vendor/templates (tooling AIOX local) | `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `EXA_API_KEY`, `GITHUB_TOKEN`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CLICKUP_API_KEY`, `N8N_API_KEY`, `RAILWAY_TOKEN`, `VERCEL_TOKEN`, `NODE_ENV` |
| Zero referencias em arquivos rastreados | `CONTEXT7_API_KEY`, `N8N_WEBHOOK_URL`, `SENTRY_DSN`, `AIOX_VERSION` |

O `.env.example` e o template generico do installer AIOX 5.4.1, mantido
anotado (nao podado nesta onda): sugere stacks (ex. Supabase) que o projeto
nunca decidiu usar. Poda so com o destino decidido (gate em
`docs/architecture/ARCHITECTURE.md`); o `.env` local espelha as 18 chaves
e so deve ganhar valores reais quando um consumidor existir.

## Arquivos locais

- `.env` — local, **gitignored** (o verify falha se rastreado).
- `.env.example` — template de vendor anotado; apenas defaults nao-secretos
  preenchidos (`NODE_ENV`, `AIOX_VERSION`); valores das demais chaves vazios.
