#!/usr/bin/env bash
# Videoları YouTube'a yüklenene kadar kendi geçici dallarında tutar.
#   ./video.sh ekle  <kanal> <dosya>   dalı oluşturur, indirme adresini yazar
#   ./video.sh liste                   yüklenmeyi bekleyen videolar
#   ./video.sh sil   <kanal> <ad>      dalı siler (yalnızca yükleme doğrulandıktan sonra)
set -euo pipefail
git rev-parse --git-dir >/dev/null
REPO="tunatnrkl/REELS"
MAX=$((100 * 1024 * 1024)) # GitHub'ın dosya başına sınırı

hata() { echo "Hata: $*" >&2; exit 1; }
ad_kontrol() { [[ "$1" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || hata "'$1' geçersiz: küçük harf (a-z), rakam ve tire kullan"; }
var_mi() { [ -n "$(git ls-remote origin "refs/heads/$1")" ]; }

case "${1:-}" in
ekle)
  [ $# -eq 3 ] || hata "kullanım: ./video.sh ekle <kanal> <dosya>"
  kanal=$2 dosya=$3
  [ -f "$dosya" ] || hata "dosya yok: $dosya (tam yol ver)"
  taban=$(basename "$dosya"); ad=${taban%.*}; uzanti=${taban##*.}
  ad_kontrol "$kanal"; ad_kontrol "$ad"
  [[ "$uzanti" =~ ^(mp4|mov|webm)$ ]] || hata "yalnızca mp4, mov, webm"
  [ "$(wc -c < "$dosya")" -lt "$MAX" ] || hata "dosya 100 MB sınırını aşıyor"
  dal="video/$kanal/$ad"
  ! var_mi "$dal" || hata "$dal zaten var"
  # Geçmişi olmayan tek commit: dal silinince videoya giden bir kayıt kalmaz.
  blob=$(git hash-object -w --no-filters -- "$dosya")
  agac=$(printf '100644 blob %s\tvideo.%s\n' "$blob" "$uzanti" | git mktree)
  commit=$(git commit-tree "$agac" -m "video: $kanal/$ad")
  git push -q origin "$commit:refs/heads/$dal"
  echo "https://raw.githubusercontent.com/$REPO/$commit/video.$uzanti"
  ;;
liste)
  git ls-remote origin 'refs/heads/video/*' | sed 's#.*refs/heads/video/##'
  ;;
sil)
  [ $# -eq 3 ] || hata "kullanım: ./video.sh sil <kanal> <ad>"
  ad_kontrol "$2"; ad_kontrol "$3"
  dal="video/$2/$3"
  var_mi "$dal" || hata "$dal bulunamadı"
  git push -q origin --delete "refs/heads/$dal"
  ! var_mi "$dal" || hata "$dal silinemedi"
  echo "Silindi: $dal"
  ;;
*) sed -n '2,5p' "$0"; exit 1 ;;
esac
