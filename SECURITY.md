# Política de Segurança

## Reportando uma vulnerabilidade

Este repositório é mantido por um único owner e consta **público** no GitHub (verificado via API em 2026-12-13; a decisão de visibilidade está registrada em `docs/operations/backlog.md`). Para reportar uma vulnerabilidade, **não abra uma issue pública** com detalhes sensíveis. Contate o mantenedor pelo perfil no GitHub (<https://github.com/wfjajara>) com descrição, passos para reproduzir (sem segredos reais — use valores fictícios) e, se houver, logs ou provas de conceito.

## Versões suportadas

| Versão | Suporte |
|---|---|
| `main` (HEAD) | ✅ correções de segurança |
| releases antigas | ❌ |

## Escopo de interesse

- exposição de segredos em código/workflows/artefatos;
- abuso de tokens de Actions;
- bypass de autenticação/autorização ou execução remota de código via entradas não confiáveis.
