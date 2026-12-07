window.__ModuleLoader__.load({
  id: 'dsh-theme-darcula',
  factory() {
    const modes = (light, dark = light) => ({ light, dark });
    const canvas = modes('#FFFFFF', '#2B2B2B');
    const chrome = modes('#F2F2F2', '#3C3F41');
    const panel = modes('#F8F8F8', '#3C3F41');
    const nested = modes('#EBEBEB', '#454849');
    const hover = modes('#E3E5E7', '#4B4E50');
    const menu = modes('#FAFAFA', '#3C3F41');
    const field = modes('#FFFFFF', '#313335');
    const control = modes('#FCFCFC', '#484B4D');
    const controlHover = modes('#ECEEF0', '#515557');
    const divider = modes('#BFC3C6', '#535659');
    const code = modes('#F8F8F8', '#272727');
    const text = modes('#242424', '#DDDDDD');
    const mutedText = modes('#53575B', '#C8CACD');
    const action = modes('#2675BF', '#4668A3');
    const actionHover = modes('#2065A7', '#4B6EAF');
    const accent = modes('#205FA1', '#8CAFE1');
    const selection = modes('#D2E4F7', '#31496C');
    const error = modes('#A52731', '#FF9191');
    const success = modes('#2A692F', '#A2C17E');
    const warning = modes('#825305', '#E8BA67');
    const toast = modes('#343638', '#414447');

    // FlatLaf's chrome and classic Darcula's editor, adapted to DSH's semantic
    // roles. The same layer follows Light, Dark and System without owning them.
    const tokens = {
      // Windows, panels, navigation, and conversation surfaces.
      '--dsw-alias-bg-base': canvas,
      '--dsw-alias-bg-layer-1': panel,
      '--dsw-alias-bg-layer-2': nested,
      '--dsw-alias-bg-layer-3': hover,
      '--dsw-alias-bg-overlay': modes('#E6E8EA', '#4A4D50'),
      '--dsw-alias-bg-module-platform': selection,
      '--dsw-alias-bg-multi-select': hover,
      '--dsw-alias-bg-document-preview': code,
      '--dsw-alias-bg-document-selection': modes('rgb(38 117 191 / 30%)', 'rgb(104 151 187 / 40%)'),
      '--dsw-alias-label-document-preview': mutedText,
      '--dsw-specific-sidebar-fill': chrome,
      '--dsw-specific-sidebar-tint': chrome,
      '--dsw-specific-sidebar-wash-top': modes('transparent'),
      '--dsw-specific-sidebar-wash-top-clear': modes('transparent'),
      '--dsw-specific-sidebar-wash-bottom': modes('transparent'),
      '--dsw-specific-sidebar-wash-bottom-clear': modes('transparent'),
      '--dsw-specific-sidebar-glass-fill': control,
      '--dsw-specific-sidebar-glass-hover': controlHover,
      '--dsw-specific-sidebar-nav-item-active': selection,
      '--dsw-specific-sidebar-nav-item-active-accent': selection,
      '--dsw-specific-selector': control,
      '--dsw-specific-input-major': field,
      '--dsw-specific-bubble': panel,
      '--dsw-specific-bubble-highlight': selection,
      '--dsw-specific-tip': hover,
      '--dsw-alias-card-fill': panel,
      '--dsw-alias-card-fill-hover': hover,
      '--dsw-alias-card-tile-fill': nested,
      '--dsw-alias-settings-card-fill': panel,
      '--dsw-alias-settings-card-stroke': modes('#D2D4D6', '#53575A'),
      '--dsw-alias-border-l1': modes('#DADCDD', '#505356'),
      '--dsw-alias-border-l2': modes('#C9CCCF', '#585C5F'),
      '--dsw-alias-border-l2-darkmode-thin': modes('#D2D4D6', '#505356'),
      '--dsw-alias-border-l3': modes('#BEC2C5', '#626669'),
      '--dsw-alias-border-l4': modes('#ADB2B6', '#6E7276'),
      '--dsw-alias-border-selected': accent,
      '--dsw-alias-label-primary': text,
      '--dsw-alias-label-primary-dimmed': text,
      '--dsw-alias-label-secondary': mutedText,
      '--dsw-alias-label-tertiary': modes('#5C6268', '#B8BBC0'),
      '--dsw-alias-label-on-color': modes('#FFFFFF'),
      '--dsw-alias-label-primary-foreground': modes('#FFFFFF', '#18191A'),

      // Keep DSH's shared inverse ink (also used on success/error badges).
      // The send button can use a classic deep-blue fill with its own white ink.
      '--dsw-alias-brand-primary': text,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
      '--dsw-alias-button-elevated-fill': control,
      '--dsw-alias-button-floating-fill': control,
      '--dsw-alias-button-floating-hover': controlHover,
      '--dsw-alias-button-ghost-active-border': accent,
      '--dsw-alias-button-ghost-active-fill': selection,
      '--dsw-alias-button-ghost-active-hover': selection,
      '--dsw-alias-button-info-fill': action,
      '--dsw-alias-button-info-hover': actionHover,
      '--dsw-alias-button-primary-fill': modes(action.light, '#8AA8DC'),
      '--dsw-alias-button-primary-hover': modes(actionHover.light, '#9AB7E7'),
      '--dsw-alias-button-primary-dimmed': nested,
      '--dsw-alias-interactive-bg-hover': modes('rgb(53 62 72 / 8%)', 'rgb(221 221 221 / 9%)'),
      '--dsw-alias-interactive-bg-hover-accent': modes('rgb(38 117 191 / 14%)', 'rgb(122 165 222 / 16%)'),
      '--dsw-alias-interactive-bg-hover-solid': hover,
      '--dsw-alias-interactive-bg-active': modes('rgb(53 62 72 / 14%)', 'rgb(221 221 221 / 15%)'),
      '--dsw-alias-link': accent,
      '--dsw-alias-state-business-primary': accent,
      '--dsw-alias-state-business-tertiary': selection,
      '--dsw-alias-state-error-primary': error,
      '--dsw-alias-state-idle-primary': modes('#82868A', '#9DA0A2'),
      '--dsw-alias-state-success-primary': success,
      '--dsw-alias-state-warn-label': warning,
      '--dsw-alias-state-warn-primary': warning,
      '--dsw-alias-trajectory-accent': accent,

      // Solid IDE-style popups, tooltips, and visible scrollbar thumbs.
      '--dsw-menu-surface-fill': menu,
      '--dsw-specific-menu': menu,
      '--dsw-alias-menu-group-header-fill': menu,
      '--dsw-alias-menu-icon': mutedText,
      '--dsw-alias-tooltip-bg': toast,
      '--dsw-alias-tooltip-label': modes('#FFFFFF', '#F2F2F2'),
      '--dsw-alias-toast-bg': toast,
      '--dsw-alias-toast-action': modes('#9EBFFF', '#AAC7FF'),
      '--dsw-alias-scrollbar-bg-l1': modes('#B9BDC0', '#676B6E'),
      '--dsw-alias-scrollbar-bg-l2': modes('#B1B5B8', '#727679'),
      '--dsw-alias-scrollbar-hover-l1': modes('#919699', '#85898C'),
      '--dsw-alias-scrollbar-hover-l2': modes('#8A8F93', '#909497'),

      // Markdown, JSON trees, Shiki, and file diffs.
      '--dsw-alias-markdown-code-block': code,
      '--dsw-alias-markdown-code-block-banner': chrome,
      '--dsw-alias-markdown-code-segment-selected': panel,
      '--dsw-alias-markdown-code-segment-unselected': nested,
      '--dsw-alias-markdown-inline-code': nested,
      '--dsw-alias-markdown-citation': nested,
      '--dsw-alias-markdown-tag': nested,
      '--dsw-alias-json-tree-property': modes('#663A87', '#BE9AD5'),
      '--dsw-alias-json-tree-string': modes('#22652D', '#A2BD77'),
      '--dsw-alias-json-tree-number': modes('#14558F', '#82B1D6'),
      '--dsw-alias-json-tree-keyword': modes('#16358D', '#D99A58'),
      '--dsw-alias-json-tree-punctuation': mutedText,
      '--dsw-alias-file-diff-added-bg': modes('#E5F1DB', '#36432D'),
      '--dsw-alias-file-diff-added-gutter': modes('#EFF6E9', '#303B29'),
      '--dsw-alias-file-diff-added-marker': success,
      '--dsw-alias-file-diff-deleted-bg': modes('#F7E3E4', '#4C3536'),
      '--dsw-alias-file-diff-deleted-gutter': modes('#FAEDEE', '#423032'),
      '--dsw-alias-file-diff-deleted-marker': error,
      '--shiki-foreground': text,
      '--shiki-background': code,
      '--shiki-token-constant': modes('#14558F', '#82B1D6'),
      '--shiki-token-string': modes('#22652D', '#A2BD77'),
      '--shiki-token-comment': modes('#646A70', '#A0A0A0'),
      '--shiki-token-keyword': modes('#16358D', '#D99A58'),
      '--shiki-token-parameter': modes('#803D00', '#BE9AD5'),
      '--shiki-token-function': modes('#6B5316', '#F5C66E'),
      '--shiki-token-string-expression': modes('#34661C', '#B4C885'),
      '--shiki-token-punctuation': mutedText,
      '--shiki-token-link': accent,

      // Small arcs are for controls only. Frames, cards, and menus are square.
      '--dsw-radius-xs': modes('2px'),
      '--dsw-radius-sm': modes('3px'),
      '--dsw-radius-md': modes('3px'),
      '--dsw-radius-lg': modes('0px'),
      '--dsw-radius-xl': modes('0px'),
      '--dsw-radius-panel': modes('0px'),
      '--dsw-corner-shape': modes('round'),
      '--dsw-menu-backdrop-filter': modes('none'),
      '--dsh-scrollbar-width': modes('10px'),
      '--dsh-font-family-code-default': modes('"JetBrains Mono", "SF Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, Courier, "PingFang SC", "Microsoft YaHei"'),
      '--dsh-button-outline-color': modes('#A2A6AA', '#73777B'),

      // Paint for the component rules below; the native DSH theme still owns mode.
      '--dsh-darcula-workbench': chrome,
      '--dsh-darcula-view-tab-active': modes('#E2E8EF', '#454A50'),
      '--dsh-darcula-composer-toolbar': modes('#FAFAFA', '#353739'),
      '--dsh-darcula-divider': divider,
      '--dsh-darcula-control': control,
      '--dsh-darcula-control-hover': controlHover,
      '--dsh-darcula-control-radius': modes('3px'),
      '--dsh-darcula-selection': selection,
      '--dsh-darcula-focus': accent,
      '--dsh-darcula-action': action,
      '--dsh-darcula-control-border': modes('#9A9EA2', '#707478'),
      '--dsh-darcula-panel-shadow': modes('rgb(0 0 0 / 16%)', 'rgb(0 0 0 / 38%)'),
    };

    const css = `
      /* Workbench: these hooks target painted surfaces, not the drag regions,
         grid tracks, portal anchors or responsive layout of the host. */
      html[data-windows-titlebar] #root div:has(> [data-rightbar-col]):has(> [data-shell-bottom]) {
        --dsh-windows-content-radius: 0px;
      }

      /* Dockkit derives this painted grip's dimensions from the panel radius.
         A square panel still needs a visible grip and its unchanged hit area. */
      body [data-dockkit-float-resize]::after {
        width: 8px;
        height: 8px;
        border-bottom-right-radius: 0;
      }

      html body, html body * {
        --dsw-elevation-stroke: 0 0 0 1px var(--dsw-elevation-stroke-color);
        --dsw-elevation-panel: var(--dsw-elevation-stroke), 0 2px 5px var(--dsh-darcula-panel-shadow);
        --dsw-elevation-prominent: var(--dsw-elevation-stroke), 0 4px 8px var(--dsh-darcula-panel-shadow);
        --dsw-elevation-soft: var(--dsw-elevation-stroke), 0 1px 2px var(--dsh-darcula-panel-shadow);
      }

      /* Cap hard-coded capsule radii on interactive boxes. Leave artwork,
         round status indicators, radios, spinners and image controls alone. */
      body :where(button, [role="button"], select, textarea, input:not([type]),
        input:is([type="button"], [type="submit"], [type="reset"], [type="text"],
          [type="search"], [type="password"], [type="email"], [type="number"],
          [type="url"], [type="tel"], [type="date"], [type="time"], [type="checkbox"])):where(:not(
            [role="radio"], :has(> :is(img, picture):only-child))) {
        border-radius: var(--dsh-darcula-control-radius) !important;
      }

      body :is(dialog, [role="dialog"], [role="menu"], [role="listbox"],
        [data-menu-material], [data-menu-backing], [data-composer-card], [data-message-bubble],
        [role="tab"], [role^="menuitem"], [role="option"], [data-dockkit-tab], [data-plan-card]) {
        border-radius: 0 !important;
      }

      body :is([role="tooltip"], kbd,
        span[data-tone]:is([data-tone="outline"], [data-tone="solid"], [data-tone="neutral"], [data-tone="quiet"],
          [data-tone="success"], [data-tone="info"], [data-tone="warning"], [data-tone="danger"]):not([aria-hidden="true"])),
      body [data-composer-dock] [data-composer-stat] > span,
      body [data-composer-input] :is([data-composer-chip], [data-composer-command]) > span,
      body button[role="switch"][aria-checked] > span:only-child:empty {
        border-radius: 2px;
      }

      body ::-webkit-scrollbar-thumb {
        border-radius: 2px;
      }

      /* Header strips, a tree without inset pills and full-width tab marks. */
      body :is(header[data-window-drag]:has(> [data-conversation-header-leading]),
        [data-sidebar-workspace-header], [data-sidebar-right-panel] [data-dockkit-strip][role="tablist"]) {
        background-color: var(--dsh-darcula-workbench);
        box-shadow: inset 0 -1px var(--dsh-darcula-divider);
      }

      body [data-sidebar-scrollport] {
        --dsh-sidebar-paint-inset: 0px;
      }

      body [data-sidebar-scrollport] > nav {
        box-shadow: inset 0 -1px var(--dsh-darcula-divider);
      }

      body [data-sidebar-scrollport] > nav > div,
      body [data-sidebar-scrollport] > nav button,
      body [data-sidebar-list-area] [data-row-key][role="treeitem"],
      body [data-shortcut-modal="settings"] nav button[aria-current] {
        border-radius: 0 !important;
      }

      body [data-conversation-tabs] [role="tab"][aria-selected="true"]::after {
        inset-inline: 0;
        height: 3px;
        border-radius: 0;
      }

      /* The blank editor keeps its title and workspace chooser, but without
         the decorative home canvas or an oversized marketing-style heading.
         HeroShell has no semantic title hook; these two scoped names ignore the
         CSS-module hash and simply stop matching if the host renames them. */
      body [data-conversation-content][data-content-phase="hero"] [data-home-whale] {
        display: none;
      }

      body [data-content-phase="hero"] [data-composer-seat] div[class$="_headline"]:has(span[class$="_previewBadge"]) {
        justify-content: flex-start;
        align-items: center;
        gap: 4px 8px;
        padding: 4px 8px;
        background: var(--dsh-darcula-workbench);
        box-shadow: inset 0 -1px var(--dsh-darcula-divider);
        font-size: 17px;
        line-height: 24px;
      }

      body [data-content-phase="hero"] [data-composer-seat] span[class$="_previewBadge"] {
        margin-top: 0;
        border-radius: 2px;
      }

      /* The sticky seat also holds the task, goal, and queue cards. Leave its
         transcript fade to DSH: only the command strip inside InputBar gets
         its own surface, so opening a dock card cannot extend that surface. */
      body [data-composer-card] > div:last-child {
        background-color: var(--dsh-darcula-composer-toolbar);
        box-shadow: inset 0 1px var(--dsh-darcula-divider);
        padding: 5px 7px;
        gap: 6px;
      }

      body [data-composer-card] > div:last-child > div,
      body [data-composer-card] > div:last-child > div > div {
        column-gap: 6px;
      }

      @media (min-width: 768px) {
        body [data-content-phase="active"] [data-composer-dock] {
          width: 100%;
          justify-content: safe flex-end;
          gap: 6px;
        }
      }

      body [data-composer-dock] :is([data-composer-stat] > :is(span, button), button[aria-haspopup="dialog"]) {
        font-variant-numeric: tabular-nums;
      }

      body [data-composer-dock] :is([data-composer-stat] > :is(span, button), button[aria-haspopup="dialog"]):not(:focus-visible) {
        box-shadow: inset -1px 0 var(--dsh-darcula-divider);
      }

      body [data-code-block-banner] {
        box-shadow: inset 0 -1px var(--dsh-darcula-divider);
      }

      @media (forced-colors: none) {
        body ::selection {
          color: var(--dsw-alias-label-primary);
          background-color: var(--dsh-darcula-selection);
        }

        /* Visible separators use the existing draggable strips, not new boxes. */
        #root div:has(> [data-rightbar-col]):has(> [data-shell-bottom]) > [data-side]:is([data-side="sidebar"], [data-side="rightbar"]) {
          background: linear-gradient(var(--dsh-darcula-divider), var(--dsh-darcula-divider)) center / 1px 100% no-repeat;
        }

        #root div:has(> [data-rightbar-col]):has(> [data-shell-bottom]) > [data-side]:is([data-side="sidebar"], [data-side="rightbar"]):is(:hover, [data-dragging]) {
          background-image: linear-gradient(var(--dsh-darcula-focus), var(--dsh-darcula-focus));
        }

        body :is([data-sidebar-scrollport] > nav > div:has(button[aria-current="page"]),
          [data-sidebar-list-area] [role="treeitem"][data-row-key^="session:"][aria-selected="true"],
          [data-shortcut-modal="settings"] nav [aria-current="true"]) {
          background-color: var(--dsh-darcula-selection);
          background-image: linear-gradient(var(--dsh-darcula-focus), var(--dsh-darcula-focus));
          background-repeat: no-repeat;
          background-position: left top;
          background-size: 3px 100%;
        }

        body :is([data-sidebar-scrollport] > nav > div:has(button[aria-current="page"]),
          [data-sidebar-list-area] [role="treeitem"][data-row-key^="session:"][aria-selected="true"],
          [data-shortcut-modal="settings"] nav [aria-current="true"]):dir(rtl) {
          background-position: right top;
        }

        /* Session view tabs are part of the workbench, not the chat canvas. */
        body [data-conversation-tabs] > [role="tab"] {
          background-color: var(--dsh-darcula-workbench);
        }

        @media (hover: hover) {
          body [data-conversation-tabs] > [role="tab"][aria-selected="false"]:hover:not(:disabled, [aria-disabled="true"]) {
            background-color: var(--dsh-darcula-control-hover);
            color: var(--dsw-alias-label-secondary);
          }
        }

        body [data-conversation-tabs] > [role="tab"][aria-selected="true"] {
          background-color: var(--dsh-darcula-view-tab-active);
          color: var(--dsw-alias-label-primary);
        }

        body [role="tab"][aria-selected="true"]:not([data-conversation-tabs] *, [data-dockkit-tab-quiet]) {
          background-color: var(--dsh-darcula-selection);
          background-image: linear-gradient(var(--dsh-darcula-focus), var(--dsh-darcula-focus));
          background-repeat: no-repeat;
          background-position: left bottom;
          background-size: 100% 3px;
        }

        body [data-dockkit-divider]::before {
          background-color: var(--dsh-darcula-divider);
        }

        body [data-composer-card]:has([data-composer-input][contenteditable="true"]:focus:not([data-dsh-automatic-focus])) {
          --dsw-elevation-stroke-color: var(--dsh-darcula-focus);
        }

        /* FlatLaf-style bordered combo boxes. Don't overwrite focus shadows,
           selected/pressed fills, or the primary Send and Stop buttons. */
        body [data-composer-card] > div:last-child :is(button[aria-haspopup], select):not(
          :disabled, [aria-disabled="true"], [aria-pressed="true"], [aria-invalid="true"]) {
          background-color: var(--dsh-darcula-control);
        }

        body [data-composer-card] > div:last-child :is(button[aria-haspopup], select):not(
          :disabled, [aria-disabled="true"], [aria-invalid="true"], :focus-visible) {
          box-shadow: inset 0 0 0 1px var(--dsh-darcula-control-border);
        }

        @media (hover: hover) {
          body [data-composer-card] > div:last-child :is(button[aria-haspopup], select):hover:not(
            :disabled, [aria-disabled="true"], [aria-pressed="true"], [aria-invalid="true"]) {
            background-color: var(--dsh-darcula-control-hover);
          }
        }

        body [data-composer-card] > div:last-child button[aria-haspopup][aria-expanded="true"]:not(
          :disabled, [aria-disabled="true"], [aria-pressed="true"]) {
          background-color: var(--dsh-darcula-selection);
        }

        body [data-message-bubble] {
          box-shadow: inset 0 0 0 1px var(--dsh-darcula-divider);
          border-inline-start: 2px solid var(--dsh-darcula-focus);
        }

        body [data-chat-flow-kind="turn-process"] [data-step-process-content] {
          box-shadow: inset 2px 0 var(--dsh-darcula-divider);
        }

        /* Native fields can also belong to wrapped controls; don't paint a new
           background on their interiors or replace their host focus outline. */
        body :is(input:not([type]), input:is([type="text"], [type="password"], [type="email"],
          [type="number"], [type="url"], [type="tel"], [type="date"], [type="time"], [type="search"]),
          textarea, select):not(:focus, :disabled, [readonly], [aria-disabled="true"], [aria-invalid="true"], [role="combobox"]) {
          border-color: var(--dsh-darcula-control-border);
          caret-color: var(--dsh-darcula-focus);
        }

        body :is(input, select, textarea)[aria-invalid="true"] {
          border-color: var(--dsw-alias-state-error-primary);
        }

        body :is(input[type="checkbox"], input[type="radio"], input[type="range"], progress) {
          accent-color: var(--dsh-darcula-action);
        }

        body button[role="switch"][aria-checked] {
          box-shadow: inset 0 0 0 1px var(--dsh-darcula-control-border);
        }

        body button[role="switch"][aria-checked="true"] {
          background-color: var(--dsh-darcula-action);
        }

        body button[role="switch"][aria-checked="true"] > span:only-child:empty {
          background-color: var(--dsw-alias-label-on-color);
        }

        body :is([role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="option"]):focus-visible:not([aria-disabled="true"], :disabled),
        body [role="option"][aria-selected="true"] {
          background-color: var(--dsh-darcula-selection);
        }
      }
    `;

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => {
          if (typeof document === 'undefined') return ctx.theme.overrideTokens('dsh-theme-darcula', tokens);

          const style = document.createElement('style');
          style.setAttribute('data-dsh-theme-darcula', '');
          style.textContent = css;
          document.head.append(style);

          // Don't report palette activation when the browser has refused the
          // stylesheet: that would silently leave DSH's original component shapes.
          try {
            if (!style.sheet?.cssRules.length) throw new Error('Darcula component stylesheet did not load');
            const disposeTokens = ctx.theme.overrideTokens('dsh-theme-darcula', tokens);
            return () => {
              style.remove();
              disposeTokens();
            };
          } catch (error) {
            style.remove();
            throw error;
          }
        });
      },
    };
  },
});
