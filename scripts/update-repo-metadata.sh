#!/usr/bin/env bash
# Set descriptions and topics for @Jeslito30's public repositories.
#
# Usage:
#   export GH_TOKEN=ghp_your_token_here
#   ./scripts/update-repo-metadata.sh
#
# The token needs permission to administer the repositories being updated
# (classic token: "repo" scope; fine-grained token: Administration read/write).
# The token is only read from the environment and is never written to disk.

set -euo pipefail

if [[ -z "${GH_TOKEN:-}" ]]; then
  echo "Error: GH_TOKEN is not set." >&2
  echo "Usage: export GH_TOKEN=... && ./scripts/update-repo-metadata.sh" >&2
  exit 1
fi

OWNER="Jeslito30"
API="https://api.github.com/repos/${OWNER}"

update_repo() {
  local repo="$1"
  local description="$2"
  local topics_json="$3"
  local payload

  payload="$(python3 - "$description" "$topics_json" <<'PY'
import json
import sys

description = sys.argv[1]
topics = json.loads(sys.argv[2])
print(json.dumps({"description": description, "topics": topics}))
PY
)"

  printf 'Updating %s... ' "$repo"
  curl -fsS -X PATCH \
    -H "Accept: application/vnd.github+json" \
    -H "Authorization: Bearer ${GH_TOKEN}" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "${API}/${repo}" \
    --data "$payload" >/dev/null
  echo "done"
}

update_repo "Jeslito30" \
  "GitHub profile — software developer, full-stack & mobile" \
  '["profile-readme", "github-profile", "portfolio"]'

update_repo "coil-projectD" \
  "Two-city IoT environmental monitoring stack with MQTT, WireGuard, InfluxDB, and Grafana" \
  '["iot", "mqtt", "wireguard", "influxdb", "grafana", "docker", "python", "monitoring"]'

update_repo "schedify" \
  "AI-assisted scheduling and reminder app built with Expo and React Native" \
  '["expo", "react-native", "mobile-app", "scheduling", "sqlite", "ai"]'

update_repo "mediaStreamingSuite" \
  "Modular media streaming suite showcasing structural design patterns in React and TypeScript" \
  '["react", "typescript", "design-patterns", "hls", "vite", "architecture"]'

update_repo "usc-ems-app-mobile" \
  "Expo / React Native mobile app for the USC event management system" \
  '["expo", "react-native", "mobile-app", "typescript", "clerk"]'

update_repo "usc-ems-app-backend" \
  "Express and Neon backend API for the USC event management system" \
  '["nodejs", "express", "neon", "postgres", "rest-api", "backend"]'

update_repo "api-quest" \
  "Expo app built with Supabase and Clerk authentication" \
  '["expo", "react-native", "supabase", "clerk", "typescript"]'

update_repo "facet-rms" \
  "PHP and SQL records management system" \
  '["php", "sql", "records-management", "web-app"]'

echo "All repository metadata updated."
