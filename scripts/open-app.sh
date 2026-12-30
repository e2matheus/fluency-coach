#!/bin/bash
#
# Open Fluency Coach as its own app: start its local server when it is not running, then show the
# installed Chrome app. When it is not installed, show it in a window of its own, without tabs or an
# address bar. How it works: docs/STANDALONE_APP.md
#
#   scripts/open-app.sh                start in the background and return at once
#   scripts/open-app.sh --foreground   keep the server in this terminal (Ctrl + C stops it)

set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

# A hotkey or a double click starts a shell with a short PATH where node is not found.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export PORT="${PORT:-3200}"

URL="http://localhost:${PORT}"
LOG_FILE="${COACH_LOG:-${TMPDIR:-/tmp}/fluency-coach.log}"
COACH_APP="${COACH_APP:-$HOME/Applications/Chrome Apps.localized/Fluency Coach.app}"
CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

FOREGROUND=0
case "${1:-}" in
  '') ;;
  --foreground) FOREGROUND=1 ;;
  *) echo "Unknown option: $1" >&2; exit 2 ;;
esac

is_coach_up() {
  curl -fsS -m 2 "$URL/api/health" 2>/dev/null | grep -q '"app":"fluency-coach"'
}

# A value of the installed app, or nothing.
app_info() {
  /usr/libexec/PlistBuddy -c "Print :$1" "$COACH_APP/Contents/Info.plist" 2>/dev/null || true
}

# Chrome is asked to launch the app by its id, as the Dock does. Opening the .app only activates it,
# which shows nothing when it is running with its window closed.
show_coach() {
  local app_id="" installed=0
  # The installed app keeps the address it was installed with, so it only serves for that port.
  if [[ "$(app_info CrAppModeShortcutURL)" == "$URL/" ]]; then
    installed=1
    app_id=$(app_info CrAppModeShortcutID)
  fi
  if [[ -n "$app_id" && -x "$CHROME_BIN" ]]; then
    nohup "$CHROME_BIN" --app-id="$app_id" >/dev/null 2>&1 &
  elif [[ "$installed" == 1 ]]; then
    open "$COACH_APP"
  elif [[ -x "$CHROME_BIN" ]]; then
    nohup "$CHROME_BIN" --app="$URL" >/dev/null 2>&1 &
  else
    open "$URL"
  fi
}

# Whether something in the page's code is newer than the file given.
changed_since() {
  [[ -n "$(find "${@:2}" -newer "$1" -print -quit)" ]]
}

# npm writes these two files last, so a missing one means that an install did not finish.
[[ -f server/node_modules/.package-lock.json && -f client/node_modules/.package-lock.json ]] &&
  ! changed_since client/node_modules/.package-lock.json client/package-lock.json &&
  ! changed_since server/node_modules/.package-lock.json server/package-lock.json ||
  npm run setup
[[ -f client/dist/index.html ]] &&
  ! changed_since client/dist/index.html client/src client/public client/index.html \
    client/vite.config.js client/package-lock.json ||
  npm run build

if is_coach_up; then
  show_coach
  exit 0
fi

if lsof -i ":${PORT}" -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "Another program is using port ${PORT}. Set PORT to a free one." >&2
  exit 1
fi

if [[ "$FOREGROUND" == 1 ]]; then
  exec node server/index.js
fi

# Detached, so this script ends: a launcher runs one script at a time, and one that stayed with the
# server would make every later press wait.
nohup node server/index.js >"$LOG_FILE" 2>&1 &
SERVER_PID=$!

for _ in $(seq 1 60); do
  if is_coach_up; then
    show_coach
    exit 0
  fi
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "The coach stopped while starting. See $LOG_FILE" >&2
    exit 1
  fi
  sleep 0.5
done
echo "The coach did not answer in time. See $LOG_FILE" >&2
exit 1
