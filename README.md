# dsh-opencode-theme

An OpenCode-like calm dark theme for the DeepSeek Harness Web UI.

It is a token-only override: no layout, no behavior, no DOM surgery. The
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

## How it works

`client.js` appends a single `<style>` element in `apply` and removes it on
dispose. Every rule is scoped to `html body[data-ds-dark-theme]`, so the light
theme keeps the shipped design. The host half (`index.js`) is empty.

## Install

Add the package to a DSH profile as a bundle:

1. Add it to `dsh.profile.bundles` in the profile's `package.json`.
2. Add a dependency - `"dsh-opencode-theme": "link:C:/path/to/dsh-opencode-theme"`
   for a local checkout, or a version range once published.
3. Reload DSH. On a profile with HMR the stylesheet is applied without a
   restart; otherwise restart DSH.

## Rollback

Disable or remove the bundle from the profile. The `<style>` element is
removed when the plugin disposes.

## Companion

Pairs with `dsh-opencode-classic-sidebar`; the `dsh-opencode-suite`
meta-bundle installs both.

## Compatibility

Built against DSH `0.3.0-rc.4`. It relies only on the theme tokens and the
`data-ds-dark-theme` attribute, so it survives most UI changes.

## License

MIT
