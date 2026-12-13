FROM frappe/build:version-16@sha256:16ece01899044bb82adb673faa207789f3d198fd2fa4dec45ac0e639845e92f1 AS builder

ARG FRAPPE_COMMIT=314dec450f578db4f4cd1987b152563648b32010
ARG TELEPHONY_COMMIT=99c0c3b2cbd70246ed33295ebe8548e2ddded17d
ARG HELPDESK_COMMIT=937f42f453c59e0ab4267360a50b687f6d5b3f45

USER frappe

# bench clones only by branch or tag, so each app is fetched at its commit onto a local `pinned` branch.
RUN set -e; \
    for pin in frappe=${FRAPPE_COMMIT} telephony=${TELEPHONY_COMMIT} helpdesk=${HELPDESK_COMMIT}; do \
      app=${pin%%=*}; src=/home/frappe/src/$app; \
      git init -q "$src"; \
      git -C "$src" remote add origin "https://github.com/frappe/$app.git"; \
      git -C "$src" fetch -q --depth 1 origin "${pin#*=}"; \
      git -C "$src" checkout -q -b pinned FETCH_HEAD; \
    done

COPY --chown=frappe:0 apps.json /opt/frappe/apps.json

# Cached Frappe assets omit the frontend dependencies required by Helpdesk's Studio portal.
RUN bench init \
      --apps_path=/opt/frappe/apps.json \
      --frappe-path=/home/frappe/src/frappe \
      --frappe-branch=pinned \
      --no-procfile \
      --no-backups \
      --skip-redis-config-generation \
      --skip-assets \
      --verbose \
      /home/frappe/frappe-bench \
  && cd /home/frappe/frappe-bench \
  && bench build --force \
  && echo "{}" > sites/common_site_config.json \
  && find apps -mindepth 1 -path "*/.git" | xargs rm -fr

FROM frappe/base:version-16@sha256:0d44d18b0045b77bd11e8034be36cee96bf8a18e1a9285121bc2848edc34a58f AS backend

USER frappe

COPY --from=builder --chown=frappe:0 /home/frappe/frappe-bench /home/frappe/frappe-bench

WORKDIR /home/frappe/frappe-bench

# The sites volume mounts over sites/, so the built assets have to live outside it.
RUN cp -r sites/assets assets && rm -rf sites/assets

# Article keyword extraction fetches these from the internet on a scheduler tick otherwise.
RUN env/bin/python -m nltk.downloader -d /home/frappe/nltk_data \
      averaged_perceptron_tagger_eng punkt_tab brown

RUN env/bin/python -m pip install --no-cache-dir --upgrade 'certifi>=2026.10.19'
