#!/usr/bin/env bash
set -euo pipefail

BASE="${BASE:-https://landing.viiversion.workers.dev}"

check() {
  local url="$1"
  local marker="$2"
  local tmp
  tmp="$(mktemp)"
  local code=""
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    code="$(curl --silent --show-error --connect-timeout 10 --max-time 25 --output "$tmp" --write-out '%{http_code}' "$url" || true)"
    if [[ "$code" == "200" ]] && [[ -s "$tmp" ]]; then
      if [[ -z "$marker" ]] || grep -Fqi "$marker" "$tmp"; then
        echo "OK $url HTTP 200"
        rm -f "$tmp"
        return 0
      fi
    fi
    sleep 3
  done
  echo "FAIL $url HTTP ${code:-none} marker=$marker" >&2
  rm -f "$tmp"
  return 1
}

check_absent() {
  local url="$1"
  local marker="$2"
  local tmp
  tmp="$(mktemp)"
  curl --silent --show-error --connect-timeout 10 --max-time 25 "$url" -o "$tmp"
  if grep -Fqi "$marker" "$tmp"; then
    echo "FAIL $url unexpectedly contains $marker" >&2
    rm -f "$tmp"
    return 1
  fi
  echo "OK $url excludes $marker"
  rm -f "$tmp"
}

# Canonical commercial architecture.
check "$BASE/" "VII-HOME-REVIEW05-PRODUCTION"
check "$BASE/" "Искусственный интеллект, системная интеграция и автоматизация бизнеса"
check "$BASE/products/" "Онлайн-бронирование"
check "$BASE/products/online-booking/" "Первый пакет"
check "$BASE/products/system-integration/" "Интеграция двух систем"
check "$BASE/industries/" "Цифровые системы по типу бизнеса"
check "$BASE/industries/tourism/" "Типовой цифровой контур"
check "$BASE/software/" "Proposal Studio"
check "$BASE/partners/" "Mini App Factory"
check "$BASE/enterprise/" "Сложные внутренние системы"
check "$BASE/en/" "Artificial intelligence, systems integration and business automation"
check "$BASE/sitemap.xml" "viiversion.com/products/online-booking/"

# Legacy commercial URLs must remain non-indexable compatibility pages.
check "$BASE/modules/online-booking/" "noindex,follow"
check "$BASE/modules/online-booking/" "/products/online-booking/"
check "$BASE/offers/booking-start/" "noindex,follow"
check "$BASE/offers/booking-start/" "/products/online-booking/"
check_absent "$BASE/sitemap.xml" "/modules/"
check_absent "$BASE/sitemap.xml" "/offers/"

# Real proof assets and legacy proof library stay reachable.
check "$BASE/assets/cases/max-tour.webp" ""
check "$BASE/assets/cases/uniq-smart-rent.webp" ""
check "$BASE/assets/cases/pet-nika.webp" ""
check "$BASE/prototypes" "PET NIKA"
check "$BASE/cases/uniq-smart-rent/" "Вся аренда начинается в одном приложении"
check "$BASE/cases/uniq-smart-rent/" "Инженерия за интерфейсом"
check "$BASE/en/cases/uniq-smart-rent/" "Engineering behind the interface"

# Server-side lead storage must be live.
check "$BASE/api/leads/health" '"version":"canonical-v4-verified-inboxes"'

# Standalone YETI FETI demo: confirm the expected HTML, not a fallback or redirect.
check "$BASE/yet-feti/" "Йети ФЭТИ — островные подарки"
check "https://viiversion.com/yet-feti/" "Йети ФЭТИ — островные подарки"
check "https://ru.viiversion.com/yet-feti/" "Йети ФЭТИ — островные подарки"

echo "PUBLIC QA PASS: system-first presentation, canonical building blocks, legacy noindex routes, proof assets and lead API are reachable."
