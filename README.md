# Personal website

Source of https://ymarselino.dpdns.org. Hugo builds the pages, Caddy serves them, Ansible deploys them.

```
hugo/          site: content, data, layouts, assets
caddy/         web server configuration
ansible/       deploy and teardown playbooks
Containerfile  builds hugo/ and caddy/ into one image
Makefile       every command below
```

You need podman, make and uv. Hugo runs in a container and uv fetches Ansible.

## Commands

| Command | Result |
|---|---|
| `make dev` | Live preview with drafts at http://localhost:1313 |
| `make check` | Test build that fails on any warning |
| `make serve` | The image as deployed, at http://localhost:1313 |
| `make stop` | Stops the local containers |
| `make deploy` | Builds here and runs the site on the hosts in the inventory |
| `make teardown` | Removes the container, its unit and its image from those hosts |

## Add a project

1. Create `hugo/content/projects/my-project/index.md`. Copy the fields from `hugo/archetypes/projects.md`.
2. Put its images in the same folder. Set `cover` to the one for the homepage.
3. Set `weight`. The lowest weight leads the homepage. All projects appear there.
4. Remove `draft: true`.

A post goes in `hugo/content/posts/`. "Writing" joins the menu and the homepage once one post is not a draft.
Career, education, papers and smaller tools are lists in `hugo/data/`.

## Shortcodes and images

- `{{< youtube url="..." title="..." >}}`
- `{{< repo name="..." url="..." desc="..." tags="Go,Python" >}}`
- `{{< cite id="x" >}}` points to `{{< ref id="x" text="..." url="..." >}}` inside `{{< refs >}}`
- `{{< pipeline >}}` shows the graphic from `hugo/data/pipeline.yaml`
- `![Alt text](image.png "Caption")`. Add `; width=480` to the caption to limit the width.

## Comments

Projects and posts have a "Show comments" button that loads Disqus. A link to a comment loads it at once.

- `shortname` under `[services.disqus]` in `hugo/hugo.toml` names the Disqus site. Empty turns comments off.
- `comments: false` in a page hides them there.
- Moderate at https://ymarselino-dpdns-org.disqus.com/admin/

## Visitor counts

A self-hosted Umami counts visits, without cookies. Settings are under `[params.umami]` in `hugo/hugo.toml`.

- `websiteID` names the site in Umami. Empty removes the script.
- `scriptURL` is the address of the Umami script.
- Only visits to the host in `baseURL` count, so `make dev` and `make serve` send nothing.
- Events: `CV opened`, `LocalSend Install`, `LocalSend Download`, `GitHub click`. The listener is at the end of `hugo/assets/js/site.js`.
- A link from another site straight to `/cv.pdf` is not counted, because a PDF runs no script.

## Deploy

1. Copy `ansible/inventory/hosts.example.yml` to `hosts.yml` and set the host.
2. The host needs podman 4.4 or newer and `loginctl enable-linger <user>`.
3. Run `make deploy`.
