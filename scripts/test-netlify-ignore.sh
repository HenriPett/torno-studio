#!/usr/bin/env bash
# Testa scripts/netlify-ignore.sh num repositório temporário.
set -euo pipefail
SCRIPT="$(cd "$(dirname "$0")" && pwd)/netlify-ignore.sh"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git init -q "$tmp/repo"; cd "$tmp/repo"
git config user.name teste; git config user.email teste@example.invalid
E=docs/blog/editorial
commit() { # commit <arquivo>...
  for f in "$@"; do mkdir -p "$(dirname "$f")"; echo "$RANDOM$RANDOM" >> "$f"; done
  git add -A; git commit -qm x; git rev-parse HEAD
}
falhas=0
caso() { # caso <esperado: pula|build> <nome> <no ar> <commit> [cached] [context]
  local marca="$tmp/marca" saida=0
  if [ "$3" = - ]; then rm -f "$marca"; else printf '%s' "$3" > "$marca"; fi
  CONTEXT=${6:-production} COMMIT_REF=$4 CACHED_COMMIT_REF=${5-$3} PUBLISHED_COMMIT_URL="file://$marca" \
    bash "$SCRIPT" >/dev/null 2>&1 || saida=$?
  local obtido=build; [ "$saida" = 0 ] && obtido=pula
  if [ "$obtido" = "$1" ]; then echo "ok    $2"; else echo "FALHA $2 (esperado $1, saída $saida)"; falhas=1; fi
}

base=$(commit src/a.txt $E/ROTINA-1.md $E/HISTORICO-INTENCAO-URL.md)
reserva=$(commit $E/ROTINA-2.md)
caso pula  "só pauta (reserva)"                        "$base" "$reserva"
registro=$(commit $E/ROTINA-2.md $E/HISTORICO-INTENCAO-URL.md)
caso pula  "só pauta acumulada (reserva + registro)"   "$base" "$registro" "$reserva"
post=$(commit src/content/blog/post.md $E/ROTINA-2.md $E/HISTORICO-INTENCAO-URL.md)
caso build "post novo"                                 "$registro" "$post"
depois=$(commit $E/ROTINA-2.md)
caso build "post + registro antes de publicar"         "$registro" "$depois" "$post"
caso build "post com build falha + registro"           "$registro" "$depois" "$post"
caso pula  "registro depois do post já no ar"          "$post" "$depois"
caso build "01/01: no ar sem marca"                    -       "$depois" "$registro"
caso build "01/01: no ar antigo, último commit é pauta" "$base" "$depois" "$reserva"
caso build "mesmo commit que está no ar"               "$depois" "$depois" "$post"
caso build "sem cache (Clear cache and deploy)"        "$post" "$depois" "$depois"
caso build "prévia de PR"                              "$post" "$depois" "$post" deploy-preview
caso build "marca que não é um sha"                    "<html>" "$depois" "$post"
caso build "marca de commit desconhecido"              0000000000000000000000000000000000000000 "$depois" "$post"
recibo=$(commit $E/receipts/r.md)
caso build "recibo em docs/blog/editorial (o build lê)" "$depois" "$recibo"
sub=$(commit $E/outra/ROTINA-3.md)
caso build "ROTINA-* em subpasta"                      "$recibo" "$sub"
misto=$(commit $E/ROTINA-2.md src/a.txt)
caso build "pauta + código"                            "$sub" "$misto"
exit $falhas
