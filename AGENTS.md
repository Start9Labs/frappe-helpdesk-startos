# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `startos/main.ts` in step with `compose.yaml` and `overrides/` in
  <https://github.com/frappe/frappe_docker>** — the daemon commands, env vars and startup ordering
  are taken from there.
- **Don't put a remote URL, branch or tag back in `apps.json`** — the `*_COMMIT` args in the
  `Dockerfile` are the pins, and `apps.json` must keep pointing at the local `pinned` copies they
  fetch, or the build floats again.
- **`seed-sites` has to run before everything else**, in `main.ts` and in both init chains — the
  `sites` volume arrives empty and root-owned, and `sites/assets` is a symlink it re-creates.
- **Keep site creation in its `runUntilSuccess` chain**, not a plain `setupOnInit` step:
  `bench new-site` needs MariaDB running.
- **`--install-app helpdesk` is enough** — frappe installs an app's `required_apps` first, which is
  how `telephony` gets in.
- **Don't add an action that only displays a stored credential.** One action generates, stores,
  applies and returns it, and the same one rotates it.
- **Don't bootstrap an `HD Agent` for Administrator** — helpdesk's `is_agent()` short-circuits on
  it.
- **Keep backups as a copy of the `db`, `sites` and `main` volumes; don't move them to
  `withMariadbDump` or hand-roll a dump.** StartOS stops the service for a backup, so the
  data-directory copy is consistent. A dump adds a MariaDB process and SQL at both ends, and its
  restore would have to keep two credentials working: the MariaDB root password in `store.json`,
  and the site user's, which `bench` writes into `site_config.json` with **no `db_user`** before
  frappe 16. Slow restores were a StartOS bug fixed in 0.4.0.2 (start-technologies#3779), not a
  reason to dump.
- **Credentials never go on a command line** — pass them to `bench` through the environment.
- **Re-check `bench`'s stdout markers when bumping the image** (`Installing frappe...`,
  `Installing helpdesk...`, `Updating DocTypes … NN%`): they drive the install progress phases, and
  a reword leaves a bar indeterminate without failing anything.
- **Don't drop the NLTK corpora from the image** — the scheduler would retry the download on every
  tick.
- **`host_name` must be an origin** — frappe appends its own paths, while the interface's URLs carry
  `/helpdesk`. Pass `new URL(url).origin` of `bestUsable`.
- **Keep `webserver_port` in `configuratorScript`.** The image's `common_site_config.json` starts
  empty, and frappe's Studio renderer fails every `/help` request without it.
- **Don't give the `StartOS` email account an IMAP folder.** Being outgoing-only is what keeps it
  behind any mailbox the user configures (`helpdesk/utils/email.py`).
