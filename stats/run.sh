#!/bin/sh
# Rebuilds the GoAccess stats reports from the nginx access log every 10 minutes.
# Output (served by nginx at /stats/): real.* = real visitors, all.* = every request.
set -u
LOG=/logs/access.log
OUT=/out
DB=/tmp/dbip-country.mmdb

# DB-IP Lite country database (CC BY 4.0), downloaded once per container start.
# This month's file may not be published yet, so fall back to last month's.
download_geoip() {
  day=$(date +%d)
  last_month=$(date -d "@$(($(date +%s) - ${day#0} * 86400))" +%Y-%m)
  for month in "$(date +%Y-%m)" "$last_month"; do
    wget -q -T 30 -O- "https://download.db-ip.com/free/dbip-country-lite-$month.mmdb.gz" | gunzip > "$DB.tmp" &&
      mv "$DB.tmp" "$DB" && return
  done
  echo "GeoIP download failed: reports without countries, retrying in 10 minutes" >&2
}

cp /app/index.html "$OUT/index.html"

# shortcut: re-parses the whole log each run and the log is never rotated;
# add --persist/--restore and logrotate if the log grows past a few hundred MB.
while :; do
  [ -s "$DB" ] || download_geoip
  GEO=""
  [ -s "$DB" ] && GEO="--geoip-database=$DB"
  if [ -s "$LOG" ]; then
    # shellcheck disable=SC2086
    goaccess "$LOG" --log-format=COMBINED $GEO --no-progress \
      --html-report-title="seasonsjob.it - all requests" \
      -o "$OUT/all.html" -o "$OUT/all.json"
    # Real visitors: successful GET of a page (no file extension or .html, so no assets),
    # from a browser user agent ("Mozilla/...") that GoAccess does not list as a crawler.
    # shellcheck disable=SC2086
    awk '$6 == "\"GET" && ($9 == 200 || $9 == 304) && /"Mozilla\// {
      split($7, path, "?"); if (path[1] !~ /\.[A-Za-z0-9]+$/ || path[1] ~ /\.html$/) print
    }' "$LOG" | goaccess - --log-format=COMBINED $GEO --no-progress \
      --ignore-crawlers --unknowns-as-crawlers \
      --html-report-title="seasonsjob.it - real visitors" \
      -o "$OUT/real.html" -o "$OUT/real.json"
  fi
  sleep 600
done
