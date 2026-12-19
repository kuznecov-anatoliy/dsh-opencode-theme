# dsh-opencode-theme

An OpenCode-like calm dark theme for the DeepSeek Harness Web UI.

It is a theme override: it retunes the design tokens and adds a small set of
targeted structural rules. It adds no features and changes no behavior. The
shipped light theme is untouched.

## What it changes

- **Surfaces** - near-black layers (`#111111` base, `#161616`/`#1b1b1b`/`#202020`
  raised, `#0e0e0e` sidebar, `#141414` inputs) instead of the shipped
  neutral-bluish ramp.
- **Text** - `#fcfcfc` primary, `#acacac` secondary, `#7a7a7a` tertiary,
  `#5f5f5f` captions.
- **Borders** - one quiet white ramp at 6/12/18/24% instead of mixed hues.
- **Radii** - a tighter scale (3-14px, window 10px).
- **Type** - Segoe UI Variable Text, with Cascadia Mono for code.
- **Accents** - one muted link blue and softened semantic states.
- **Structure** - a few hairline borders (sidebar/main split, header, right
  panel, turn footer), an inset ring on the composer, card spacing for subagent
  activity rows, muted file-tree icons and the tertiary tone of the account
  label. CSS only, no component logic.

## How it works

`client.js` appends a single `<style>` element in `apply` and removes it on
dispose. Every rule is scoped to `html body[data-ds-dark-theme]`, so the light
theme keeps the shipped design. The host half (`index.js`) exports an empty
`apply`.

## Install

### From GitHub

Install it as a bundle in your DSH profile - from the Plugins page, or by
adding the spec to the profile's `package.json`:

```json
"dependencies": {
  "dsh-opencode-theme": "git+https://github.com/kuznecov-anatoliy/dsh-opencode-theme.git#v0.1.1"
}
```

and `dsh-opencode-theme` to `dsh.profile.bundles`.

Use the git URL, not the `codeload` tarball URL: pnpm keeps the archive's root
folder for a plain remote tarball and then cannot find `package.json`.

### From a local checkout

```json
"dsh-opencode-theme": "link:C:/path/to/dsh-opencode-theme"
```

then add `dsh-opencode-theme` to `dsh.profile.bundles` and reload DSH. On a
profile with HMR the stylesheet is applied without a restart; otherwise restart
DSH.

### Do not enable the same module twice

`dsh-opencode-suite` already inserts the `opencode-theme` Loader row. Keep
exactly one of them enabled - if the standalone `dsh-opencode-theme` bundle is
enabled at the same time, two patches insert the same row id.

## Rollback

Disable or remove the bundle from the profile. The `<style>` element is
removed when the plugin disposes.

## Companion

Pairs with `dsh-opencode-classic-sidebar`; the `dsh-opencode-suite`
meta-bundle installs both. The balance-metric alignment rule only matches
markup from that sidebar plugin - with it disabled, the rule is inert.

## Compatibility

Built and tested against DSH `0.3.0-rc.4`. Besides the theme tokens it hooks a
number of internal DOM attributes (`data-composer-card`, `data-sidebar-right-panel`,
`data-files-entry`, `data-activity-item`, ...), so a DSH UI update can break
individual rules. The `engines` range allows the 0.3.x line; check the look
after a DSH update.

## License

MIT
