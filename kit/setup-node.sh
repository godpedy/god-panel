#!/usr/bin/env bash
# ============================================================
#  گادپنل — نصب خودکار نود روی Cloudflare
#  استفاده:  ./setup-node.sh --token CF_API_TOKEN [--name god-node-1]
#            [--panel-url https://god.xxx.workers.dev --panel-pass رمز]
#  پیش‌نیاز: curl + python3
# ============================================================
set -euo pipefail
C_G="\033[1;32m"; C_R="\033[1;31m"; C_Y="\033[1;33m"; C_B="\033[1;36m"; C_0="\033[0m"
say(){ echo -e "$@"; }
die(){ say "${C_R}✗ $*${C_0}"; exit 1; }
[ -t 1 ] || { C_G=""; C_R=""; C_Y=""; C_B=""; C_0=""; }

TOKEN=""; WNAME="god-node-1"; PANEL_URL=""; PANEL_USER="god"; PANEL_PASS="god"
while [ $# -gt 0 ]; do case "$1" in
  --token) TOKEN="${2:-}"; shift 2;;
  --name)  WNAME="${2:-}"; shift 2;;
  --panel-url) PANEL_URL="${2:-}"; shift 2;;
  --panel-user) PANEL_USER="${2:-}"; shift 2;;
  --panel-pass) PANEL_PASS="${2:-}"; shift 2;;
  *) die "پارامتر ناشناخته: $1";;
esac; done
[ -n "$TOKEN" ] || die "توکن لازم است — مثال: ./setup-node.sh --token CF_API_TOKEN"
command -v curl >/dev/null || die "curl نصب نیست"
command -v python3 >/dev/null || die "python3 نصب نیست"
DIR="$(cd "$(dirname "$0")" && pwd)"
SRC="$DIR/node/god-node-worker.js"
[ -f "$SRC" ] || SRC="$DIR/god-node-worker.js"
[ -f "$SRC" ] || die "فایل node/god-node-worker.js پیدا نشد — کنار اسکریپت باشد"

CF="https://api.cloudflare.com/client/v4"
jget(){ python3 -c "import json,sys
d=json.load(sys.stdin)
$1"; }
chk(){ jget "
if not d.get('success'):
    print(json.dumps(d.get('errors'), ensure_ascii=False))
    sys.exit(1)" ; }
api(){ local m="$1" p="$2" body="${3:-}"
  if [ -n "$body" ]; then
    curl -sS -X "$m" -H "Authorization: Bearer $TOKEN" -H "content-type: application/json" -d "$body" "$CF$p"
  else
    curl -sS -X "$m" -H "Authorization: Bearer $TOKEN" "$CF$p"
  fi
}
field(){ echo "$1" | jget "print(d$2)" 2>/dev/null; }

say "${C_B}━━━ ۱/۷ بررسی توکن ━━━${C_0}"
RV=$(api GET /user/tokens/verify)
echo "$RV" | chk || die "توکن نامعتبر"
say "${C_G}✓ توکن معتبر است${C_0}"

say "${C_B}━━━ ۲/۷ شناسایی اکانت ━━━${C_0}"
RA=$(api GET /accounts)
echo "$RA" | chk
ACCS_N=$(echo "$RA" | jget "print(len(d['result']))")
if [ "$ACCS_N" -eq 1 ]; then ACC=$(echo "$RA" | jget "print(d['result'][0]['id'])");
else
  say "${C_Y}چند اکانت پیدا شد:${C_0}"
  echo "$RA" | jget "
for i,a in enumerate(d['result']): print(i+1, a['name'], a['id'])"
  read -rp "شماره اکانت: " IDX
  ACC=$(echo "$RA" | jget "print(d['result'][$IDX-1]['id'])")
fi
say "${C_G}✓ اکانت: $ACC${C_0}"

say "${C_B}━━━ ۳/۷ بررسی نسخهٔ قبلی ━━━${C_0}"
RS=$(api GET "/accounts/$ACC/workers/scripts")
echo "$RS" | chk
EXISTS=$(echo "$RS" | jget "
ids=[s['id'] for s in d['result']]
print('yes' if '$WNAME' in ids else 'no')")

if [ "$EXISTS" = "yes" ]; then
  say "${C_Y}↺ اسکریپت موجود است — حالت به‌روزرسانی (سکرت‌ها حفظ می‌شوند)${C_0}"
  NODE_SECRET=""
  if [ -f "$DIR/node-info.txt" ]; then
    NODE_SECRET=$(python3 -c "
import re
s=open('$DIR/node-info.txt').read()
m=re.search(r'NODE_SECRET: ([0-9a-f]+)', s)
print(m.group(1) if m else '')" 2>/dev/null || true)
    [ -n "$NODE_SECRET" ] && say "${C_G}✓ سکرت قبلی از node-info.txt خوانده شد${C_0}"
  fi
  RB=$(api GET "/accounts/$ACC/workers/scripts/$WNAME/bindings")
  echo "$RB" | chk
  echo "$RB" | jget "
import json
out=[]
for b in d['result']:
    if b.get('type')=='secret_text':
        continue  # با keep_bindings حفظ می‌شود — نباید در bindings بیاید
    elif b.get('type')=='plain_text':
        out.append({'type':'plain_text','name':b['name'],'text':b.get('text','')})
    elif b.get('type')=='d1':
        out.append({'type':'d1','name':b['name'],'id':b['id']})
    elif b.get('type')=='kv_namespace':
        out.append({'type':'kv_namespace','name':b['name'],'namespace_id':b['namespace_id']})
    elif b.get('type')=='durable_object_namespace':
        out.append({'type':'durable_object_namespace','name':b['name'],'namespace_id':b['namespace_id']})
print(json.dumps({'main_module':'god-node-worker.js','compatibility_date':'2024-11-06','compatibility_flags':['nodejs_compat'],'bindings':out,'keep_bindings':['secret_text']}))" > /tmp/god-meta.json
WURL=$(echo "$RB" | jget "
vals=[b.get('text') for b in d['result'] if b.get('type')=='plain_text' and b.get('name')=='PUBLIC_URL']
print(vals[0] if vals else '')")
  PUT_URL="$CF/accounts/$ACC/workers/scripts/$WNAME"
  NSID=$(echo "$RB" | jget "
ids=[b.get('namespace_id') for b in d['result'] if b.get('type')=='durable_object_namespace']
print(ids[0] if ids else '')")
  KVID=$(echo "$RB" | jget "
ids=[b.get('namespace_id') for b in d['result'] if b.get('type')=='kv_namespace']
print(ids[0] if ids else '')")
  D1ID=$(echo "$RB" | jget "
ids=[b.get('id') for b in d['result'] if b.get('type')=='d1']
print(ids[0] if ids else '')")
else
  say "${C_B}━━━ ۴/۷ ساخت D1 و KV ━━━${C_0}"
  RD=$(api POST "/accounts/$ACC/d1/database" "{\"name\":\"${WNAME}-db\"}")
  echo "$RD" | chk || die "ساخت D1 ناموفق"
  D1ID=$(field "$RD" "['result']['uuid']")
  RK=$(api POST "/accounts/$ACC/storage/kv/namespaces" "{\"title\":\"${WNAME}-kv\"}")
  echo "$RK" | chk || die "ساخت KV ناموفق"
  KVID=$(field "$RK" "['result']['id']")
  say "${C_G}✓ D1: $D1ID${C_0}"; say "${C_G}✓ KV: $KVID${C_0}"

  say "${C_B}━━━ ۵/۷ ساخت سکرت امن و آپلود ورکر ━━━${C_0}"
  NODE_SECRET=$(openssl rand -hex 24 2>/dev/null || python3 -c "import secrets;print(secrets.token_hex(24))")
  [ ${#NODE_SECRET} -ge 32 ] || die "تولید سکرت ناموفق"

  SUB=$(field "$(api GET "/accounts/$ACC/workers/subdomain")" "['result']['subdomain']")
  [ -n "$SUB" ] || die "subdomain اکانت پیدا نشد"
  WURL="$WNAME.$SUB.workers.dev"

  cat > /tmp/god-meta.json <<EOF
{"main_module":"god-node-worker.js","compatibility_date":"2024-11-06","compatibility_flags":["nodejs_compat"],"bindings":[{"type":"d1","name":"D1","id":"$D1ID"},{"type":"kv_namespace","name":"KV","namespace_id":"$KVID"},{"type":"secret_text","name":"NODE_SECRET","text":"$NODE_SECRET"},{"type":"plain_text","name":"PUBLIC_URL","text":"$WURL"}]}
EOF
  R1=$(curl -sS -X PUT -H "Authorization: Bearer $TOKEN" \
    -F 'metadata=@/tmp/god-meta.json;type=application/json;charset=UTF-8' \
    -F 'god-node-worker.js=@'"$SRC"';type=application/javascript+module' \
    "$CF/accounts/$ACC/workers/scripts/$WNAME")
  echo "$R1" | chk || die "آپلود مرحلهٔ ۱ ناموفق"

  cat > /tmp/god-meta.json <<EOF
{"main_module":"god-node-worker.js","compatibility_date":"2024-11-06","compatibility_flags":["nodejs_compat"],"bindings":[{"type":"d1","name":"D1","id":"$D1ID"},{"type":"kv_namespace","name":"KV","namespace_id":"$KVID"},{"type":"secret_text","name":"NODE_SECRET","text":"$NODE_SECRET"},{"type":"plain_text","name":"PUBLIC_URL","text":"$WURL"}],"migrations":{"new_tag":"v1","new_sqlite_classes":["LiveCounter"]}}
EOF
  R2=$(curl -sS -X PUT -H "Authorization: Bearer $TOKEN" \
    -F 'metadata=@/tmp/god-meta.json;type=application/json;charset=UTF-8' \
    -F 'god-node-worker.js=@'"$SRC"';type=application/javascript+module' \
    "$CF/accounts/$ACC/workers/scripts/$WNAME")
  echo "$R2" | chk || die "آپلود مرحلهٔ ۲ (migration) ناموفق"

  RN=$(api GET "/accounts/$ACC/workers/durable_objects/namespaces")
  echo "$RN" | chk
  NSID=$(echo "$RN" | jget "
c=[n for n in d['result'] if n.get('class')=='LiveCounter']
c.sort(key=lambda n: n.get('created_on',''))
print(c[-1]['id'] if c else '')")
  [ -n "$NSID" ] || die "namespace LiveCounter پیدا نشد"
  say "${C_G}✓ DO namespace: $NSID${C_0}"

  cat > /tmp/god-meta.json <<EOF
{"main_module":"god-node-worker.js","compatibility_date":"2024-11-06","compatibility_flags":["nodejs_compat"],"bindings":[{"type":"d1","name":"D1","id":"$D1ID"},{"type":"kv_namespace","name":"KV","namespace_id":"$KVID"},{"type":"secret_text","name":"NODE_SECRET","text":"$NODE_SECRET"},{"type":"plain_text","name":"PUBLIC_URL","text":"$WURL"},{"type":"durable_object_namespace","name":"LiveCounter","namespace_id":"$NSID"}]}
EOF
  PUT_URL="$CF/accounts/$ACC/workers/scripts/$WNAME"
fi

say "${C_B}━━━ ۶/۷ آپلود نهایی + وریفای ━━━${C_0}"
R3=$(curl -sS -X PUT -H "Authorization: Bearer $TOKEN" \
  -F 'metadata=@/tmp/god-meta.json;type=application/json;charset=UTF-8' \
  -F 'god-node-worker.js=@'"$SRC"';type=application/javascript+module' \
  "$PUT_URL")
echo "$R3" | chk || die "آپلود نهایی ناموفق"

LM=$(curl -sS -H "Authorization: Bearer $TOKEN" "$CF/accounts/$ACC/workers/scripts/$WNAME" -o /tmp/god-live.bin -w "%{http_code}")
[ "$LM" = "200" ] || die "دانلود نسخهٔ لایو ناموفق ($LM)"
LIVE_MD5=$(python3 -c "
import re,hashlib
raw=open('/tmp/god-live.bin','rb').read()
b=re.match(rb'--([0-9a-f]+)\r\n', raw).group(1)
s=raw.index(b'\r\n\r\n')+4
e=raw.index(b'\r\n--'+b, s)
print(hashlib.md5(raw[s:e]).hexdigest())")
LOCAL_MD5=$(python3 -c "import hashlib;print(hashlib.md5(open('$SRC','rb').read()).hexdigest())")
[ "$LIVE_MD5" = "$LOCAL_MD5" ] || die "وریفای md5 ناموفق"
say "${C_G}✓ md5 لایو = لوکال: $LOCAL_MD5${C_0}"

if [ "$EXISTS" != "yes" ]; then
  say "${C_B}━━━ ۷/۷ فعال‌سازی workers.dev و تست ━━━${C_0}"
  RE=$(api POST "/accounts/$ACC/workers/scripts/$WNAME/subdomain" '{"enabled":true}')
  echo "$RE" | chk || die "فعال‌سازی subdomain ناموفق"
  sleep 5
fi
NODE_URL="${WURL:-}"
if [ -z "$NODE_URL" ]; then
  SUB=$(field "$(api GET "/accounts/$ACC/workers/subdomain")" "['result']['subdomain']")
  NODE_URL="$WNAME.$SUB.workers.dev"
  NSID=$(field "$(api GET "/accounts/$ACC/workers/durable_objects/namespaces")" "['result'][-1]['id']")
  # سکرت موجود را از bindings نمی‌شود خواند — فقط هشدار
fi

# تست سلامت با سکرت (فقط نصب تازه که سکرت را می‌دانیم)
if [ "$EXISTS" != "yes" ]; then
  HP=$(curl -sS -m 15 -w "|%{http_code}" -H "Authorization: Bearer $NODE_SECRET" "https://$NODE_URL/_my/api/node/ping" || echo "|000")
  say "${C_B}سلامت نود: $HP${C_0}"
fi

# ثبت خودکار در پنل
NODE_ID=""
{ echo "نود گاد — $(date '+%Y-%m-%d %H:%M')"
  echo "آدرس: https://$NODE_URL"
  echo "NODE_SECRET: $NODE_SECRET"
  echo "شناسه در پنل: ${NODE_ID:--}"
  echo "اسکریپت: $WNAME | md5: $LOCAL_MD5"
} > "$DIR/node-info.txt"
say "اطلاعات در ${C_B}$DIR/node-info.txt${C_0} ذخیره شد"
if [ -n "$PANEL_URL" ]; then
  say "${C_B}━━━ ثبت نود در پنل ━━━${C_0}"
  PC="/tmp/god-cookie.txt"
  RL=$(curl -sS -m 20 -c "$PC" -X POST "$PANEL_URL/api/login" -H "content-type: application/json" -d "{\"user\":\"$PANEL_USER\",\"pass\":\"$PANEL_PASS\"}")
  LOK=$(echo "$RL" | jget "print('ok' if d.get('ok') else 'no')" 2>/dev/null || echo "no")
  [ "$LOK" = "ok" ] || say "${C_Y}⚠ ورود به پنل ناموفق — رمز ادمین را با --panel-pass بده؛ ثبت دستی انجام شود${C_0}"
  RADD=$(curl -sS -m 60 -b "$PC" -X POST "$PANEL_URL/_my/api/nodes" -H "content-type: application/json" \
    -d "{\"action\":\"add\",\"host\":\"$NODE_URL\",\"name\":\"$WNAME\",\"secret\":\"$NODE_SECRET\"}")
  AOK=$(echo "$RADD" | jget "print('ok' if d.get('ok') else 'no')" 2>/dev/null || echo "no")
  if [ "$AOK" = "ok" ]; then
    NODE_ID=$(field "$RADD" "['id']")
    PING=$(field "$RADD" "['ping']")
    say "${C_G}✓ نود در پنل ثبت شد — id: $NODE_ID | ping: $PING${C_0}"
  elif echo "$RADD" | grep -q "قبلاً"; then
    say "${C_G}✓ نود از قبل در پنل ثبت بود${C_0}"
  else
    say "${C_Y}⚠ ثبت در پنل ناموفق: $RADD${C_0}"
    say "${C_Y}  دستی اضافه کن: پنل → مدیریت نودها → host=$NODE_URL secret=$NODE_SECRET${C_0}"
  fi
else
  say "${C_Y}ℹ بدون --panel-url: نود نصب شد ولی هنوز در پنل ثبت نشده${C_0}"
fi

say ""
say "${C_G}════════════════════════════════════════${C_0}"
say "${C_G}  ✅ نود گاد نصب شد${C_0}"
say "${C_G}════════════════════════════════════════${C_0}"
say "  آدرس نود:       ${C_B}https://$NODE_URL${C_0}"
say "  NODE_SECRET:    ${C_B}$NODE_SECRET${C_0}"
say "  شناسه در پنل:    ${C_B}${NODE_ID:-ثبت نشد — دستی اضافه کن}${C_0}"
say "  ${C_Y}⚠ NODE_SECRET را جایی ذخیره کن — برای افزودن دستی در پنل لازم است${C_0}"
say "${C_G}════════════════════════════════════════${C_0}"
{ echo "نود گاد — $(date '+%Y-%m-%d %H:%M')"
  echo "آدرس: https://$NODE_URL"
  echo "NODE_SECRET: $NODE_SECRET"
  echo "شناسه در پنل: ${NODE_ID:--}"
  echo "اسکریپت: $WNAME | md5: $LOCAL_MD5"
} > "$DIR/node-info.txt"
say "اطلاعات در ${C_B}$DIR/node-info.txt${C_0} هم ذخیره شد"
