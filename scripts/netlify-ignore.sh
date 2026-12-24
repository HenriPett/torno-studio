#!/usr/bin/env bash
# "ignore" da Netlify: saída 0 cancela a build, saída 1 segue.
# Só pula quando, desde o commit que está NO AR (commit.txt), mudou apenas o
# registro da pauta editorial. Em qualquer dúvida, builda.
# Para forçar uma build: "Clear cache and deploy site" na Netlify ou um build hook.

build() { echo "netlify-ignore: build ($1)"; exit 1; }

[ "${CONTEXT:-}" = production ] || build "não é produção"
[ -n "${COMMIT_REF:-}" ] || build "sem COMMIT_REF"
[ "${CACHED_COMMIT_REF:-}" != "$COMMIT_REF" ] || build "sem cache ou mesmo commit da última build"

# Comparar com o que está publicado, não com o commit ou a build anterior: assim um post
# cuja build falhou ou foi substituída na fila não se perde num commit de registro.
no_ar=$(curl -fsS --max-time 15 "${PUBLISHED_COMMIT_URL:-https://tornostudio.com/commit.txt}" 2>/dev/null) || build "sem marca do commit no ar"
[[ $no_ar =~ ^[0-9a-f]{40}$ ]] || build "marca inválida"
[ "$no_ar" != "$COMMIT_REF" ] || build "rebuild do commit no ar"

# Arquivos que o build não lê. Se o git falhar (commit desconhecido), builda.
if git diff --quiet "$no_ar" "$COMMIT_REF" -- . \
  ':(exclude,glob)docs/blog/editorial/ROTINA-*.md' \
  ':(exclude,glob)docs/blog/editorial/HISTORICO-INTENCAO-URL.md'; then
  echo "netlify-ignore: pulada, só a pauta mudou desde $no_ar"
  exit 0
fi
build "há mudança fora da pauta desde $no_ar"
