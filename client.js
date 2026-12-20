window.__ModuleLoader__.load({
  id: 'dsh-opencode-theme',
  factory() {
    const CSS = `
/* dsh-opencode-theme: an OpenCode-like calm dark theme.
   Token overrides and two base rules only; no layout is changed. */

html body[data-ds-dark-theme] {
  color-scheme: dark;

  /* Type: one sans, one mono, both local on Windows. */
  --dsh-font-family-text-default: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --dsh-font-family-code-default: "Cascadia Mono", "Cascadia Code", Consolas, "Courier New", monospace;
  --dsw-font-family: var(--dsh-font-family-text-default);

  /* Radii: 3/6/8/10/12 instead of 4/8/12/16/20/28. */
  --dsw-radius-xs: 3px;
  --dsw-radius-sm: 6px;
  --dsw-radius-md: 8px;
  --dsw-radius-lg: 10px;
  --dsw-radius-xl: 12px;
  --dsw-radius-panel: 14px;
  --dsh-windows-content-radius: 10px;

  /* Neutral ramp: the shipped one is blue-tinted, OpenCode is pure gray. */
  --dsw-static-neutral-bluish-1000: #0a0a0a;
  --dsw-static-neutral-bluish-950: #111111;
  --dsw-static-neutral-bluish-900: #181818;
  --dsw-static-neutral-bluish-875: #1d1d1d;
  --dsw-static-neutral-bluish-850: #232323;
  --dsw-static-neutral-bluish-800: #2e2e2e;
  --dsw-static-neutral-bluish-750: #3a3a3a;
  --dsw-static-neutral-bluish-700: #4a4a4a;
  --dsw-static-neutral-bluish-600: #5f5f5f;
  --dsw-static-neutral-bluish-500: #8a8a8a;
  --dsw-static-neutral-bluish-400: #acacac;
  --dsw-static-neutral-bluish-310: #d0d0d0;
  --dsw-static-neutral-bluish-300: #d4d4d4;
  --dsw-static-neutral-bluish-200: #e6e6e6;
  --dsw-static-neutral-bluish-150: #ededed;
  --dsw-static-neutral-bluish-100: #efefef;
  --dsw-static-neutral-bluish-90: #f0f0f0;
  --dsw-static-neutral-bluish-75: #f3f3f3;
  --dsw-static-neutral-bluish-60: #f6f6f6;
  --dsw-static-neutral-bluish-55: #f7f7f7;
  --dsw-static-neutral-bluish-50: #fcfcfc;

  /* Surfaces: OpenCode's near-black stack. */
  --dsw-alias-bg-base: #111111;
  --dsw-alias-bg-document-preview: #111111;
  --dsw-alias-bg-layer-1: #161616;
  --dsw-alias-bg-layer-2: #1b1b1b;
  --dsw-alias-bg-layer-3: #202020;
  --dsw-alias-bg-presentation-stage: #0a0a0a;
  --dsw-alias-bg-document-selection: rgba(255, 255, 255, 0.12);
  --dsw-alias-bg-multi-select: #202020;
  --dsw-alias-bg-module-platform: #1a1a1a;
  --dsw-alias-bg-overlay: #4a4a4a;
  --dsw-alias-bg-skeleton: rgba(255, 255, 255, 0.06);
  --dsw-specific-sidebar-fill: #0e0e0e;
  --dsw-specific-input-major: #141414;
  --dsw-specific-login-input: #141414;
  --dsw-specific-selector: #1f1f1f;
  --dsw-specific-tip: #1a1a1a;
  --dsw-specific-menu: rgba(22, 22, 22, 0.96);
  --dsw-menu-surface-fill: rgba(22, 22, 22, 0.96);
  --dsw-alias-menu-group-header-fill: rgba(22, 22, 22, 0.98);
  --dsw-alias-card-fill: #161616;
  --dsw-alias-card-fill-hover: #1c1c1c;
  --dsw-alias-card-tile-fill: rgba(255, 255, 255, 0.05);
  --dsw-alias-hovercard-bg: #1b1b1b;
  --dsw-alias-toast-bg: #1f1f1f;
  --dsw-alias-tooltip-bg: #1f1f1f;

  /* Text. */
  --dsw-alias-label-primary: #fcfcfc;
  --dsw-alias-label-primary-dimmed: #e0e0e0;
  --dsw-alias-label-secondary: #acacac;
  --dsw-alias-label-tertiary: #7a7a7a;
  --dsw-alias-label-caption: #5f5f5f;
  --dsw-alias-label-dimmed: #3a3a3a;
  --dsw-alias-label-document-preview: #acacac;

  /* Borders: thin and quiet. */
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.06);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.12);
  --dsw-alias-border-l2-darkmode-thin: rgba(255, 255, 255, 0.08);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.18);
  --dsw-alias-border-l4: rgba(255, 255, 255, 0.24);
  --dsw-alias-border-selected: #7a7a7a;

  /* Interaction. */
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.06);
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.1);
  --dsw-alias-interactive-bg-hover-solid: #1f1f1f;
  --dsw-alias-interactive-bg-hover-accent: rgba(255, 255, 255, 0.14);
  --dsw-alias-interactive-bg-hover-danger: rgba(224, 133, 133, 0.12);
  --dsw-specific-sidebar-nav-item-active: #232323;
  --dsw-specific-sidebar-nav-item-active-accent: #232323;
  --dsw-alias-button-ghost-active-fill: #232323;
  --dsw-alias-button-ghost-active-hover: #2a2a2a;
  --dsw-alias-button-ghost-active-border: #3a3a3a;
  --dsw-alias-button-elevated-fill: #2a2a2a;
  --dsw-alias-button-floating-fill: #1f1f1f;
  --dsw-alias-button-floating-hover: #262626;
  --dsw-alias-button-tool-bar-fill: rgba(255, 255, 255, 0.06);
  --dsw-alias-button-tool-bar-fill-invisible: rgba(255, 255, 255, 0.03);
  --dsw-alias-button-tool-bar-hover: rgba(255, 255, 255, 0.1);
  --dsw-alias-button-primary-fill: #fcfcfc;
  --dsw-alias-button-primary-hover: #e8e8e8;
  --dsw-alias-button-primary-dimmed: #2a2a2a;
  --dsw-alias-button-contrast-fill: #fcfcfc;
  --dsw-alias-button-info-fill: #2a2a2a;
  --dsw-alias-button-info-hover: #333333;
  --dsw-alias-appearance-selected-fill: #2a2a2a;
  --dsw-alias-appearance-selected-border: #7a7a7a;

  /* One quiet accent instead of the blue chrome. */
  --dsw-alias-link: #a9bfd8;
  --dsw-alias-state-business-primary: #c6cdd6;
  --dsw-alias-state-business-tertiary: #262a2f;
  --dsw-alias-trajectory-accent: #808080;
  --dsw-alias-toast-action: #cfcfcf;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #c6cdd6;
  --dsw-specific-sidebar-right-flash: #8fa3ba;
  --dsw-alias-chart-messages: #8fa3ba;
  --dsw-alias-chart-system: #6f6f6f;
  --dsw-alias-chart-tools: #9a8f86;
  --dsw-alias-label-deep-diving: #8a8a8a;
  --dsw-alias-label-deep-diving-shimmer: rgba(255, 255, 255, 0.12);

  /* Semantic states stay recognizable but lose their neon. */
  --dsw-alias-state-done-primary: #b8b8b8;
  --dsw-alias-state-error-primary: #e08585;
  --dsw-alias-state-error-secondary: #d97a7a;
  --dsw-alias-state-success-primary: #7fb894;
  --dsw-alias-state-success-secondary: #6fa882;
  --dsw-alias-state-success-tertiary: #1e2a22;
  --dsw-alias-state-warn-primary: #d0a86a;
  --dsw-alias-state-warn-secondary: #b99660;
  --dsw-alias-state-warn-label: #d0a86a;
  --dsw-alias-state-warn-tertiary: #2c251a;
  --dsw-alias-state-idle-primary: #6a6a6a;

  /* Code and markdown surfaces. */
  --dsw-alias-markdown-code-block: #141414;
  --dsw-alias-markdown-code-block-banner: #1a1a1a;
  --dsw-alias-markdown-inline-code: #1d1d1d;
  --dsw-alias-markdown-code-segment-selected: #232323;
  --dsw-alias-markdown-code-segment-unselected: #161616;
  --dsw-alias-markdown-placeholder: #1c1c1c;
  --dsw-alias-markdown-tag: #1c1c1c;

  /* Misc. */
  --dsw-alias-switch-thumb: #fcfcfc;
  --dsw-alias-scrollbar-bg-l1: #2a2a2a;
  --dsw-alias-scrollbar-bg-l2: #333333;
  --dsw-alias-scrollbar-hover-l1: #3a3a3a;
  --dsw-alias-scrollbar-hover-l2: #444444;
  --dsw-specific-bubble: #1b1b1b;
  --dsw-specific-bubble-highlight: #262626;
  --dsw-alias-illustration-background: #1a1a1a;
  --dsw-alias-illustration-backing: #202020;
  --dsw-alias-illustration-detail: #4a4a4a;
  --dsw-alias-illustration-surface: #2a2a2a;
  --dsw-alias-hovercard-label-primary: #fcfcfc;
  --dsw-alias-hovercard-label-secondary: #acacac;
  --dsw-alias-hovercard-label-tertiary: #7a7a7a;
  --dsw-alias-hovercard-state-done: #b8b8b8;
  --dsw-alias-hovercard-state-error: #e08585;
}

/* Structural separators: OpenCode keeps its regions delineated. */
html body[data-ds-dark-theme] div[class*="sidebarCol"] {
  border-right: 1px solid rgba(255, 255, 255, 0.14);
}

html body[data-ds-dark-theme] header[data-window-drag] {
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
}

html body[data-ds-dark-theme] [data-sidebar-right-panel] {
  border-left: 1px solid rgba(255, 255, 255, 0.09);
}

html body[data-ds-dark-theme] [data-composer-card] {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}

html body[data-ds-dark-theme] [data-composer-card]:focus-within {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
}

html body[data-ds-dark-theme] [data-turn-process] {
  border-bottom-color: rgba(255, 255, 255, 0.1);
}

/* The running total always keeps the second grid column, so it lines up with
   the Go chip's "нед" even if a metric before it is missing. */
html body[data-ds-dark-theme] [data-dpr-balance-metric]:has([data-dpr-balance-total]) {
  grid-column: 2;
}

/* The hero screen has no header content and no right-hand section: do not draw
   their separators there. */
html body[data-ds-dark-theme]:has([data-content-phase="hero"]) header[data-window-drag] {
  border-bottom-color: transparent;
}

html body[data-ds-dark-theme]:has([data-content-phase="hero"]) [data-sidebar-right-panel] {
  border-left-color: transparent;
}

/* Right-panel file icons stay quiet gray until the panel is hovered (or
   focused), the way OpenCode keeps its file tree from adding colour noise. */
html body[data-ds-dark-theme] [data-sidebar-right-panel] [data-files-entry] > div > :is(button, span) > svg {
  filter: grayscale(1);
  opacity: 0.55;
  transition: filter 120ms ease, opacity 120ms ease;
}

html body[data-ds-dark-theme] [data-sidebar-right-panel]:is(:hover, :focus-within) [data-files-entry] > div > :is(button, span) > svg {
  filter: none;
  opacity: 1;
}

/* The file names follow the same quiet-gray rule: subdued at rest, a step
   brighter when the panel is hovered, never pure white. */
html body[data-ds-dark-theme] [data-sidebar-right-panel] [data-files-entry] > div > :is(button, span) {
  color: #8a8a8a;
  transition: color 120ms ease;
}

html body[data-ds-dark-theme] [data-sidebar-right-panel]:is(:hover, :focus-within) [data-files-entry] > div > :is(button, span) {
  color: var(--dsw-alias-label-secondary);
}

/* The signed-in account row is chrome, not a headline: keep it as quiet ink. */
html body[data-ds-dark-theme] [data-slot="settings.launcher"] {
  color: var(--dsw-alias-label-tertiary);
}

html body[data-ds-dark-theme] [data-slot="settings.launcher"] :is(span, button) {
  color: inherit;
}

html body[data-ds-dark-theme] [data-slot="settings.launcher"]:hover :is(span, button) {
  color: var(--dsw-alias-label-secondary);
}

/* Subagent calls read as one quiet card instead of another 24px tool row. */
html body[data-ds-dark-theme] [data-chat-flow-kind="tool-call"]:has([data-tool^="subagent"], [data-tool="task"], [data-tool="agent_team"]) {
  margin: 3px 0;
  padding: 2px 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  background: #141414;
}

html body[data-ds-dark-theme] [data-chat-flow-kind="tool-call"]:has([data-tool^="subagent"], [data-tool="task"], [data-tool="agent_team"]):hover {
  border-color: rgba(255, 255, 255, 0.18);
}

html body[data-ds-dark-theme] [data-chat-flow-kind="tool-call"]:has([data-tool^="subagent"], [data-tool="task"], [data-tool="agent_team"]) [class*="_title"] {
  color: var(--dsw-alias-state-success-primary);
}

/* Subagent rows in the session panel read as cards, like OpenCode's task card. */
html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] li[data-activity-item] {
  margin: 4px 0;
  padding: 2px 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  background: #141414;
  transition: border-color 120ms ease, background-color 120ms ease;
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] li[data-activity-item]:hover {
  border-color: rgba(255, 255, 255, 0.16);
  background: #171717;
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-activity-text] {
  color: var(--dsw-alias-label-secondary);
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-activity-time] {
  color: var(--dsw-alias-label-caption);
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-activity-status="done"] [data-activity-status-slot] {
  color: var(--dsw-alias-state-success-primary);
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-activity-status="running"] [data-activity-status-slot] {
  color: var(--dsw-alias-state-warn-primary);
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-subagent-open-aside] {
  color: var(--dsw-alias-label-tertiary);
}

html body[data-ds-dark-theme] [data-session-panel-activities="subagents"] [data-subagent-open-aside]:hover {
  color: var(--dsw-alias-label-primary);
}

html body[data-ds-dark-theme] ::selection {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}
`

    return {
      apply(ctx) {
        ctx.effect(() => {
          const tag = document.createElement('style')
          tag.dataset.opencodeTheme = ''
          tag.textContent = CSS
          document.head.appendChild(tag)
          return () => { tag.remove() }
        }, 'opencode-theme: styles')
      },
    }
  },
})
