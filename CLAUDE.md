# CLAUDE.md

## gstack

Este repositorio incluye el paquete completo de skills de [gstack](https://github.com/garrytan/gstack) (Garry Tan), vendorizadas directamente en `.claude/skills/`. Están disponibles para cualquier sesión de Claude Code que abra este proyecto, sin necesidad de instalación global.

Skills disponibles (usar como `/nombre`):

`/autoplan` `/benchmark` `/benchmark-models` `/browse` `/canary` `/careful` `/codex` `/connect-chrome` `/context-save` `/context-restore` `/cso` `/design-consultation` `/design-html` `/design-review` `/design-shotgun` `/devex-review` `/diagram` `/document-generate` `/document-release` `/freeze` `/guard` `/gstack-upgrade` `/health` `/investigate` `/ios-clean` `/ios-design-review` `/ios-fix` `/ios-qa` `/ios-sync` `/land-and-deploy` `/landing-report` `/learn` `/make-pdf` `/office-hours` `/open-gstack-browser` `/pair-agent` `/plan-ceo-review` `/plan-design-review` `/plan-devex-review` `/plan-eng-review` `/plan-tune` `/qa` `/qa-only` `/retro` `/review` `/scrape` `/setup-browser-cookies` `/setup-deploy` `/setup-gbrain` `/ship` `/skillify` `/spec` `/sync-gbrain` `/unfreeze`

Puntos de partida útiles para este proyecto (Vite + React + TypeScript):
- `/review` — auditoría de código antes de un PR
- `/qa` — pruebas funcionales sobre la app corriendo en local
- `/ship` — checklist de release disciplinado
- `/investigate` — depuración sistemática de bugs

Algunas skills (`ios-*`, `setup-browser-cookies`, `setup-gbrain`, `sync-gbrain`, `pair-agent`) apuntan a flujos de Garry Tan (iOS/Xcode, sincronización entre máquinas, otros agentes de IA) que no aplican a este proyecto — quedan vendorizadas para referencia pero no se espera usarlas aquí.

`/gstack-upgrade` requiere red y el CLI `bun`/`git` para traer la versión más reciente desde `github.com/garrytan/gstack`; no es necesario para que las demás skills funcionen.
