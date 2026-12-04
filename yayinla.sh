#!/bin/sh
# ------------------------------------------------------------------
#  Uğur Mermer – siteyi GitHub'a gönderir (klasörün tamamı)
#
#  Kullanım (Terminal'de bu klasördeyken):
#      sh yayinla.sh
#  İsterseniz bir not ekleyin:
#      sh yayinla.sh "Galeriye yeni fotoğraflar eklendi"
#
#  - Dosya sayısı ve boyut sınırı yoktur (web sitesinden yüklemedeki 100 dosya sınırı burada yok).
#  - Göndermeden önce neyin değişeceğini listeler ve onayınızı ister.
#  - GitHub'a gidince site birkaç dakika içinde otomatik güncellenir.
#  - İlk gönderimde kullanıcı adı ve şifre sorulur: şifre yerine GitHub "token"ı yapıştırın
#    (README.md → "Yayınlama"). Mac bunu hatırlar, sonra bir daha sormaz.
# ------------------------------------------------------------------

REPO="${YAYIN_REPO:-https://github.com/LightningChampion/Local-business.git}"
BRANCH="main"

cd "$(dirname "$0")" || exit 1

dur() { printf '\n%s\n\n' "$1"; exit 1; }

command -v git >/dev/null 2>&1 || dur "git bulunamadı. Terminal'de  xcode-select --install  yazıp kurun, sonra tekrar deneyin."
[ -f index.html ] && [ -d src ] || dur "Bu betik site klasörünün içinde (index.html ile aynı yerde) çalışmalı."

# 1) Klasörü GitHub deposuna bağla (ilk seferde)
if [ ! -d .git ]; then
  git init -q || dur "git init yapılamadı."
fi
git symbolic-ref HEAD "refs/heads/$BRANCH" 2>/dev/null
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO"
else
  git remote add origin "$REPO"
fi

# Yarım kalmış eski bir işlem varsa temizle
[ -d .git/rebase-merge ] || [ -d .git/rebase-apply ] && git rebase --abort >/dev/null 2>&1

# 2) GitHub'daki son durumu al
echo "GitHub'daki son durum alınıyor (ilk seferde biraz sürebilir)…"
git fetch -q origin "$BRANCH" || dur "GitHub'a bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin."

# 3) Bu klasörün geçmişi GitHub'la bağlantılı değilse (yeni indirilmiş klasör, git init vb.)
#    dalı GitHub'daki son duruma taşı. Dosyalarınıza dokunulmaz; aradaki fark bir sonraki adımda listelenir.
if ! git rev-parse -q --verify HEAD >/dev/null 2>&1 || ! git merge-base HEAD "origin/$BRANCH" >/dev/null 2>&1; then
  git reset -q "origin/$BRANCH" || dur "GitHub'daki son duruma geçilemedi."
fi

# 4) Klasörün tamamını hazırla (.gitignore'dakiler hariç: .claude-tmp, node_modules, .DS_Store)
git add -A

DEGISIKLIK=$(git diff --cached --name-status)
if [ -z "$DEGISIKLIK" ]; then
  if git merge-base --is-ancestor HEAD "origin/$BRANCH"; then
    echo ""
    echo "Gönderilecek yeni bir değişiklik yok: GitHub'daki site bu klasörle aynı."
    exit 0
  fi
else
  YENI=$(printf '%s\n' "$DEGISIKLIK" | grep -c '^A')
  DEG=$(printf '%s\n' "$DEGISIKLIK" | grep -c '^[MRT]')
  SIL=$(printf '%s\n' "$DEGISIKLIK" | grep -c '^D')
  echo ""
  echo "GitHub'a gönderilecek değişiklikler:"
  echo "   Değişen dosya: $DEG"
  echo "   Yeni dosya:    $YENI"
  echo "   Silinecek:     $SIL"
  echo ""
  printf '%s\n' "$DEGISIKLIK" | sed -e 's/^A[[:space:]]*/   yeni      /' -e 's/^M[[:space:]]*/   değişti   /' -e 's/^D[[:space:]]*/   SİLİNECEK /' -e 's/^[RT][0-9]*[[:space:]]*/   değişti   /' | head -40
  [ $((YENI + DEG + SIL)) -gt 40 ] && echo "   … ve $((YENI + DEG + SIL - 40)) dosya daha"
  if [ "$SIL" -gt 0 ]; then
    echo ""
    echo "DİKKAT: $SIL dosya GitHub'da var ama bu klasörde yok; gönderirseniz GitHub'dan da silinir."
  fi
  echo ""
  printf "Gönderilsin mi? (e/h): "
  read -r CEVAP
  case "$CEVAP" in
    e|E|evet|Evet|EVET) ;;
    *) git reset -q; echo "İptal edildi, hiçbir şey gönderilmedi."; exit 0 ;;
  esac
  NOT="${1:-Site güncellemesi}"
  git commit -q -m "$NOT – $(date '+%d.%m.%Y %H:%M')" || dur "Kayıt (commit) oluşturulamadı."
fi

# 5) GitHub'da bu sırada başka bir değişiklik yapıldıysa onun üstüne al
if ! git merge-base --is-ancestor "origin/$BRANCH" HEAD; then
  if ! git rebase -q "origin/$BRANCH" >/dev/null 2>&1; then
    git rebase --abort >/dev/null 2>&1
    dur "GitHub'da bu klasörde olmayan değişiklikler var ve sizinkilerle çakışıyor. Hiçbir şey gönderilmedi; bu mesajı Claude'a gösterin."
  fi
fi

# 6) Gönder
echo ""
echo "Gönderiliyor…"
if git push -u origin "$BRANCH"; then
  echo ""
  echo "Tamam, GitHub'a gönderildi."
  echo "Site birkaç dakika içinde güncellenir. Durumu buradan izleyebilirsiniz:"
  echo "   https://github.com/LightningChampion/Local-business/actions"
else
  echo ""
  echo "Gönderilemedi. En sık nedenleri:"
  echo " - Şifre sorulduğunda GitHub şifresi yazıldı: şifre yerine token yapıştırılmalı (README → Yayınlama)."
  echo " - Token oluşturulurken 'repo' ve 'workflow' kutuları işaretlenmedi."
  echo " - Giriş yapılan hesabın bu depoya yazma izni yok."
  echo "Dosyalarınız güvende; sorunu düzelttikten sonra  sh yayinla.sh  komutunu tekrar çalıştırın."
  exit 1
fi
