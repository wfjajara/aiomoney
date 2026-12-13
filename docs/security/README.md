# Segurança — aiomoney

> Placeholder de identidade/governança: sem código de produto. Política de
> reporte de vulnerabilidade: ver `../../SECURITY.md`.

## Nunca expor

- Dados financeiros pessoais (extratos, saldos, credenciais bancárias).
- `.env` com valores reais, tokens ou chaves de qualquer serviço.
- Evidências brutas de reconciliação que identifiquem contas/pessoas.

## Regras

- Decisões canônicas vivem no Notion (DOC-07, ADM-REG-001, ADM-ARQ-001);
  este repo não duplica o conteúdo canônico.
- Invariante financeira (ARCHITECTURE.md): nenhuma verificação de correção
  financeira é afirmada sem evidência executável — o gate atual é
  estrutural apenas (ver verification.md).
