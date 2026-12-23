HUGO_IMAGE := ghcr.io/gohugoio/hugo:v0.162.1
IMAGE      := localhost/personal-blog
PORT       ?= 1313
HUGO       := podman run --rm --userns=keep-id --user $(shell id -u):$(shell id -g) \
              --security-opt label=disable -e HUGO_CACHEDIR=/tmp/hugo \
              -v $(CURDIR)/hugo:/project -w /project
ANSIBLE    := cd ansible && uvx --from ansible-core ansible-playbook

.PHONY: help dev check image serve stop deploy teardown clean
help: ## List the commands
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | sed -E 's/:.*## /\t/' | expand -t 12

dev: ## Live preview with drafts at http://localhost:1313
	$(HUGO) --name personal-blog-dev -p 127.0.0.1:$(PORT):1313 $(HUGO_IMAGE) server --bind 0.0.0.0 --port 1313 --baseURL http://localhost:$(PORT)/ --appendPort=false --buildDrafts --poll 700ms --renderToMemory

check: ## Build the site and fail on any warning
	$(HUGO) --network none $(HUGO_IMAGE) --minify --panicOnWarning --renderToMemory

image: ## Build the image that gets deployed
	podman build -t $(IMAGE):latest .

serve: image ## Run the deployed image at http://localhost:1313
	podman run -d --rm --replace --name personal-blog -p 127.0.0.1:$(PORT):8080 $(IMAGE):latest

stop: ## Stop local containers of this site
	-podman stop --ignore personal-blog personal-blog-dev

deploy: ## Build here, then run the site on the hosts in ansible/inventory/hosts.yml
	$(ANSIBLE) playbooks/deploy.yml

teardown: ## Remove the site from those hosts
	$(ANSIBLE) playbooks/teardown.yml

clean: ## Delete local build output
	rm -rf hugo/public hugo/resources hugo/hugo_stats.json hugo/.hugo_build.lock
