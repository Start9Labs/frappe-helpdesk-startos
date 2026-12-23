FROM frappe/build:version-16@sha256:74fb7781b69d0be67441d9228acb8426ab2bae06b0082425cb9acf95253cea78 AS builder

ARG FRAPPE_COMMIT=1e59ebb8121933131de8bea83d58e8e6c80ac43b
ARG TELEPHONY_COMMIT=ce3eed5283b4145c4d9fd9e79f3fc24aff0a5896
ARG HELPDESK_COMMIT=251c77ee432d943c5bba371a517c7b3c858e8346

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

FROM frappe/base:version-16@sha256:daa2567da53dac2cc056cfc1b54e971406b52c9f36e96119a985f625ad9f265c AS backend

USER frappe

COPY --from=builder --chown=frappe:0 /home/frappe/frappe-bench /home/frappe/frappe-bench

WORKDIR /home/frappe/frappe-bench

# The sites volume mounts over sites/, so the built assets have to live outside it.
RUN cp -r sites/assets assets && rm -rf sites/assets

# Article keyword extraction fetches these from the internet on a scheduler tick otherwise.
RUN env/bin/python -m nltk.downloader -d /home/frappe/nltk_data \
      averaged_perceptron_tagger_eng punkt_tab brown

RUN env/bin/python -m pip install --no-cache-dir --upgrade 'certifi>=2026.10.19'
