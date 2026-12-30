#!/bin/bash
set -euo pipefail
repo=/home/sybacom/repositories/sysbanker
live=/home/sybacom/public_html/debrom
state=/home/sybacom/sysbanker-deploy-state
baseline=0ad8d543e162984bb43554710f87f73563d2a0f4
cd "$repo"
mkdir -p "$state"
mkdir "$state/lock" 2>/dev/null || { echo 'Deployment lock exists. Check for another deployment.' >&2; exit 1; }
trap 'rm -f "$state/commit.tmp"; rmdir "$state/lock"' EXIT
if [[ -f "$state/commit" ]]; then read -r baseline < "$state/commit"; fi
git merge-base --is-ancestor "$baseline" HEAD || { echo 'Deployment baseline is not an ancestor of HEAD.' >&2; exit 1; }
backup=$(mktemp -d "$state/backup.XXXXXXXX")
files=()
pages=()
git diff --no-renames --name-only -z "$baseline" HEAD > "$backup/changes"
while IFS= read -r -d '' file; do
  case "$file" in
    .gitignore|.cpanel.yml|deploy-sysbanker.sh) continue ;;
    css/*.css|js/*.js) ;;
    */*) echo "Unexpected nested path: $file" >&2; exit 1 ;;
    *.php) ;;
    *) echo "Unexpected tracked path: $file" >&2; exit 1 ;;
  esac
  case "$file" in config.php|sendemail.php|testbanklist.php|js/main.js) echo "Excluded path: $file" >&2; exit 1 ;; esac
  [[ "$file" != /* && "$file" != *..* ]] || { echo "Unsafe path: $file" >&2; exit 1; }
  git cat-file -e "HEAD:$file" 2>/dev/null || { echo "Deletion requires manual review: $file" >&2; exit 1; }
  dest="$live/$file"
  dir=$(dirname "$dest")
  [[ -d "$dir" && ! -L "$dir" && ! -L "$dest" ]] || { echo "Missing or unsafe destination: $file" >&2; exit 1; }
  if git cat-file -e "$baseline:$file" 2>/dev/null; then
    [[ -f "$dest" ]] || { echo "Live file missing: $file" >&2; exit 1; }
    git show "$baseline:$file" > "$backup/baseline"
    cmp -s "$backup/baseline" "$dest" || { echo "Live file differs from deployment baseline: $file" >&2; exit 1; }
    mkdir -p "$backup/$(dirname "$file")"
    cp -p "$dest" "$backup/$file"
  else
    [[ ! -e "$dest" ]] || { echo "New file already exists on live site: $file" >&2; exit 1; }
  fi
  case "$file" in
    index.php|login.php) pages+=("$file") ;;
    *) files+=("$file") ;;
  esac
done < "$backup/changes"
# Publish entry pages only after the assets and templates they reference.
for file in "${files[@]}" "${pages[@]}"; do
  dest="$live/$file"
  temp=$(mktemp "${dest}.deploy.XXXXXXXX")
  git show "HEAD:$file" > "$temp"
  if [[ -e "$dest" ]]; then chmod --reference="$dest" "$temp"; else chmod 644 "$temp"; fi
  mv -f "$temp" "$dest"
  echo "Deployed $file"
done
git rev-parse HEAD > "$state/commit.tmp"
mv -f "$state/commit.tmp" "$state/commit"
echo "Deployment complete. Backups: $backup"
