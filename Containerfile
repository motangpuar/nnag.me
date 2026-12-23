# The built site and its web server in one image. The host needs only podman.
FROM ghcr.io/gohugoio/hugo:v0.162.1 AS build
USER root
WORKDIR /project
COPY hugo/ .
RUN hugo --minify --gc --panicOnWarning --cacheDir /tmp/cache --destination /out

FROM docker.io/library/caddy:2-alpine
LABEL app=personal-blog
COPY caddy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /out /srv
USER 1000
EXPOSE 8080
