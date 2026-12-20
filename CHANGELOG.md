# Changelog

## 0.1.2 - 2026-12-21

- Style `task` tool calls as subagent cards too, not only `subagent*` and
  `agent_team`: delegated agents now read as one quiet card in every form.

## 0.1.1 - 2026-12-19

Documentation and metadata corrections; no runtime change.

- Correct the description: the theme is token-first, not token-only - it also
  applies a small set of structural CSS rules.
- Document installing from the GitHub tag (git URL, not the codeload tarball).
- Warn that `dsh-opencode-suite` already inserts the `opencode-theme` row; do
  not enable both bundles.
- Note that the balance-metric rule depends on `dsh-opencode-classic-sidebar`.
- Note that the theme hooks internal DOM attributes, so a DSH UI update can
  break individual rules.

## 0.1.0 - 2026-12-19

First release.

- OpenCode-like dark theme as a token-only override, scoped to
  `body[data-ds-dark-theme]` so the light theme keeps the shipped design.
- Pure-gray neutral ramp, near-black surfaces, quiet borders, tighter radii.
- Two-family type stack: Segoe UI Variable Text with Cascadia Mono for code.
- Muted accents and softened semantic colors.
