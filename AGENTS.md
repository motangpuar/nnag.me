# AGENTS.md

- **Overview:** personal portfolio at https://ymarselino.dpdns.org. Hugo builds it, Caddy serves it, Ansible deploys it.

## Layout
- `hugo/` site, `caddy/` web server config, `ansible/` deploy and teardown, `Containerfile` one image with both
- See `README.md` for commands and how to add a project

## Toolchain
- podman, make, uv. Hugo 0.162.1 runs from `ghcr.io/gohugoio/hugo:v0.162.1`; `uvx` fetches Ansible.

## Commands
- `make check` test build, must exit 0 with no warnings
- `make serve` the deployable image at http://localhost:1313, `make stop` to end it
- `make dev` live preview with drafts
- `uvx ansible-lint --offline playbooks roles` from `ansible/`

## Rules
- Every project shows on the homepage, ordered by `weight`. Do not hide one behind a flag.
- Do not publish placeholder posts. Keep `draft: true` until the text is done.
- Career, papers and small tools live in `hugo/data/`. Keep them in step with the CV.
- `hugo/static/cv.pdf` is a copy of `~/104/CV/out/cv.pdf`, the general variant.
- The GitHub repo is public. Keep real hosts in `ansible/inventory/hosts.yml`, which git ignores.
