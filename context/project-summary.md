# Project Summary

This file explains what the project is, why it exists, its scope, tech stack, and current state.

## Project Name

HomelabDeck Web (`homelabdeck-dev/web`)

## Short Description

Fast, multilingual directory site for self-hosted software and HomeLab/infrastructure apps, live at `homelabdeck.dev`. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and `next-intl` internationalization.

## Main Objective

Catalog self-hosted applications with real Proof-of-Work evidence (dashboard/settings screenshots, resource footprint, compatibility matrix, ready-to-use `docker-compose.yml`) so HomeLab enthusiasts and self-hosters can evaluate an app before deploying it — not a dashboard for managing infrastructure.

## Tech Stack & Core Dependencies

- **Framework**: Next.js `16.3.6` (App Router)
- **UI Library**: React `19.2.8` & React DOM `19.2.8`
- **Styling**: Tailwind CSS `v4` (`@tailwindcss/postcss`)
- **Localization**: `next-intl` `^4.14.7`
- **Language**: TypeScript `^5`
- **Hosting/CI**: GitHub + Vercel (Jamstack, SSG/SSR); domain via Cloudflare (DNS & HSTS)

## Included in Scope

- Web application pages, layout, and UI components in `src/`
- App catalog entries as JSON in `src/content/apps/` (name, category, license, compatibility, screenshots, docker-compose, alternatives, EN/BG copy)
- Proof-of-Work screenshots in `public/screenshots/<slug>/` (WebP)
- Internationalization dictionary and locale messages in `messages/` (English + Bulgarian)
- Frontend development, build scripts, and linting

## Excluded from Scope

- Backend server infrastructure logic (unless specified)
- Modifying auto-generated Next.js rules in `AGENTS.md`

## Current State

- Live in production at `homelabdeck.dev` (Vercel), live as of 2026-10-07.
- App catalog holds 35 entries: adguard-home, anythingllm, applio, audiobookshelf, casaos, comfyui, freshrss, gitea, grafana, home-assistant, homepage, immich, jellyfin, memos, n8n, navidrome, nextcloud, nginx-proxy-manager, ollama, open-webui, paperless-ngx, pi-hole, portainer, prowlarr, radarr, sonarr, stirling-pdf, syncthing, tailscale, tts-webui, tuxee, uptime-kuma, vaultwarden, vikunja, wiki-js.
- All 35 entries have their Proof-of-Work gallery published in `public/screenshots/<slug>/` and their own logo in `public/icons/` (`icon` field in the JSON, rendered by `src/components/AppIcon.tsx`).
- 20 guides (newest `navidrome-music-server-proxmox-lxc`, 2026-12-19, EN-only, Navidrome 0.65.0 in PERMANENT LXC 130 (.73, Samsung-500-gb, kept as the user's music server, Homepage tile), demo library = Kevin MacLeod CC BY 4.0 tracks; navidrome is the 35th app; before it `vaultwarden-oracle-free-cloudflare-tunnel`, 2026-12-19, EN-only, from the real 2026-12-14 setup on an Oracle Always Free VM, domain/IP replaced by example.com; before it `self-hosted-ai-stack-one-gpu`, 2026-11-28, EN-only overview of the whole AI stack with our own infographic (new guide section kind `image`); before it `nextcloud-aio-proxmox-vm-tailscale`, 2026-11-28, EN-only, AIO 15.1.1 in throwaway VM 195 on Samsung-500-gb behind Tailscale Serve (deleted after; first VM-based guide); nextcloud is the 34th app; before it `anythingllm-ollama-proxmox-lxc`, 2026-11-28, EN-only, Docker in throwaway LXC 196 on Samsung-500-gb (deleted after) against Ollama gemma4 on LXC 107; Dify only described from docs, not tested (user choice); anythingllm is the 33rd app; before it `stirling-pdf-docker-proxmox-lxc`, 2026-11-28, EN-only, Docker in throwaway LXC 197 on Samsung-500-gb (not local-lvm, after the 11-27 freeze), Stirling PDF 3.5.0, deleted after; stirling-pdf is the 32nd app; before it `syncthing-proxmox-lxc-file-sync`, 2026-11-28, EN-only, tested with two throwaway LXCs 198+199 syncing to each other (Syncthing 2.1.7, deleted after); syncthing is the 31st app and the first in category cloud-storage-files; before it `tailscale-proxmox-lxc-subnet-router`, 2026-11-28, EN-only, every step re-run that day in throwaway LXC 199 (deleted after), admin-console screenshots from the user redacted; tailscale is the 30th catalog app, chosen from a 2026-11-28 demand check (Google Trends via user CSV export: tailscale 157 vs jellyfin 100); before it `applio-voice-model-proxmox-lxc`, 2026-11-23, EN-only, compose file rebuilt from scratch and checked on LXC 126 that day (HTTP 200, CUDA on RTX 3090, edge-tts TTS works), training numbers from the 2026-10-10 run; before it `tuxee-browser-terminal-proxmox-lxc` and `local-ai-coding-agent-ollama-aider-opencode`, 2026-11-08, EN-only, own measurements on LXC 128 (Tuxee 1.2.1, native install) against Ollama gpt-oss on LXC 107; tuxee is the 26th catalog app; before them `vaultwarden-sqlite-to-postgresql`, 2026-11-06, EN-only, procedure tested in a throwaway Docker setup; before it `jellyfin-sonarr-radarr-stack-proxmox-lxc`, 2026-11-06, EN-only, live LXC checked, Kodi+JellyCon direct play test; before it `gpu-passthrough-proxmox-lxc`, 2026-11-01, EN-only, own setup checked live; before it `comfyui-ai-images-at-home`, 2026-10-23, EN/BG, own RTX 3090 measurements; before it `ollama-open-webui-private-chatgpt`, EN/BG) in `src/content/guides/`; newsletter backend live (see `decisions.md` 2026-10-18); footer + left side panel.
- hldeck installer (2026-11-07): `/en/installer`, `public/install.sh`, `public/hldeck.sh` (copies of github.com/homelabdeck-dev/hldeck, MIT; re-copy on each release). Profiles starter/media/media-lite, CLI status/update/backup/export/wire. Announcement FB post scheduled Thu 2026-11-19 18:00 EET.
- AI Pack waitlist (2026-11-16): `/en/ai-pack`, a demand test for a planned paid hldeck add-on; nothing is sold yet (see `decisions.md` 2026-11-16).
- Weekly notes in `src/content/weekly/` (7; newest `2026-w47`, 2026-11-16, Sonarr/Radarr/Prowlarr; every catalog app is covered by a note).
- Privacy policy at `/en/privacy` (2026-11-29), footer link "Privacy"; update it whenever data collection changes.
- Light/dark theme toggle in navbar (2026-10-10, replaced the language switcher; site is EN-only since 2026-11-01; /bg redirects to /en) — see `decisions.md`.

## Important Locations

- `src/app/[locale]/` — routed pages (home, apps list, app detail)
- `src/content/apps/*.json` — one file per catalog entry, source of truth for screenshot filenames
- `public/screenshots/<slug>/` — published Proof-of-Work WebP images
- `messages/` — Locale strings and translation files
- `public/` — Static assets
