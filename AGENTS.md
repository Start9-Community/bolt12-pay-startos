# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never ask LND to enable onion messages.** LND 0.21 advertises them natively, and setting `protocol.custom-*` on top aborts server creation (`feature bit: 39 already set`) and crash-loops it.
- **Keep the primary URL's `fallback: false` and the hand-written `taskSetPrimaryUrl`.** A fallback would advertise `.local` as the LNURL base, and `primaryUrl.setupTask` would raise a task on every fresh install, where LNURL is opt-in.
- **`store.json` lives on the `startos` volume, which is not mounted into the container and is not backed up.** That keeps the package's chosen URL out of the application's reach, but the primary URL does not survive a restore. Don't move it to `main` to "fix" the backup without deciding whether the app should be able to see it.
