import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { apply as hostApply } from '../index.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const manifest = JSON.parse(read('package.json'));

function loadClient() {
  const entries = [];
  runInNewContext(read(manifest.exports['./client']), {
    window: { __ModuleLoader__: { load: (definition) => entries.push(definition) } },
  }, { filename: 'client.js', timeout: 1000 });
  assert.equal(entries.length, 1);
  assert.equal(entries[0].id, manifest.name);
  return entries[0].factory(() => assert.fail('Client unexpectedly required another module'));
}

function activate() {
  const plugin = loadClient();
  const cleanups = [];
  let current;
  let calls = 0;
  plugin.apply({
    theme: {
      setTheme: () => assert.fail('Activation must not change the appearance preference'),
      overrideTokens(source, tokens) {
        assert.equal(source, manifest.name);
        calls++;
        current = tokens;
        return () => { current = undefined; };
      },
    },
    effect(create) {
      const cleanup = create();
      if (cleanup !== undefined) cleanups.push(cleanup);
    },
  });
  assert.equal(calls, 1);
  return {
    read: () => current,
    dispose: () => { for (const cleanup of cleanups.reverse()) cleanup(); },
  };
}

function relativeLuminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const linear = hex.slice(1).match(/../g).map((pair) => {
    const value = parseInt(pair, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(a, b) {
  const x = relativeLuminance(a);
  const y = relativeLuminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

test('bundle has one Host row and a self-contained Web Client with localized metadata', () => {
  assert.equal(typeof hostApply, 'function');
  assert.deepEqual(manifest.dsh.client, {
    platform: 'web', immediately: true, inject: ['@deepseek-ai/dsh-client-ui-theme'],
  });
  assert.deepEqual([...loadClient().inject], ['theme']);
  assert.deepEqual(read(manifest.dsh.bundle.patch).trimEnd().split(/\r?\n/), [
    '- insert:', `    - id: ${manifest.name}`, `      name: ${manifest.name}`,
  ]);
  for (const locale of ['en', 'zh']) {
    const { meta } = JSON.parse(read(manifest.exports['./locale/*.json'].replace('*', locale)));
    assert.ok(meta.title.length > 0);
    assert.ok(meta.description.length > 0);
  }
  assert.match(read(manifest.exports['./icon']), /^<svg\b/);
});

test('one reversible theme effect provides both DSH modes and shared geometry', () => {
  const active = activate();
  const tokens = active.read();
  for (const [name, pair] of Object.entries(tokens)) {
    assert.match(name, /^--[\w-]+$/);
    assert.deepEqual(Object.keys(pair).sort(), ['dark', 'light']);
    for (const mode of ['light', 'dark']) assert.ok(typeof pair[mode] === 'string' && pair[mode].length > 0, `${name} ${mode}`);
  }
  const cssReferences = read(manifest.exports['./client']).matchAll(/var\((--dsh-darcula-[\w-]+)/g);
  for (const [, name] of cssReferences) assert.ok(Object.hasOwn(tokens, name), `Undeclared CSS variable: ${name}`);
  assert.notEqual(tokens['--dsw-alias-bg-base'].light, tokens['--dsw-alias-bg-base'].dark);
  assert.notEqual(tokens['--shiki-token-keyword'].light, tokens['--shiki-token-keyword'].dark);
  for (const mode of ['light', 'dark']) {
    assert.equal(tokens['--dsw-radius-panel'][mode], '0px');
    assert.equal(tokens['--dsw-radius-xl'][mode], '0px');
    assert.equal(tokens['--dsh-darcula-control-radius'][mode], '3px');
    assert.equal(tokens['--dsw-menu-backdrop-filter'][mode], 'none');
    assert.notEqual(tokens['--dsh-darcula-workbench'][mode], tokens['--dsw-alias-bg-base'][mode]);
  }
  active.dispose();
  assert.equal(active.read(), undefined);
});

test('only the composer toolbar gets its own fill, not the seat that includes expanding cards', () => {
  const active = activate();
  const tokens = active.read();
  for (const mode of ['light', 'dark']) {
    assert.notEqual(tokens['--dsh-darcula-composer-toolbar'][mode], tokens['--dsh-darcula-workbench'][mode]);
  }
  const source = read(manifest.exports['./client']);
  assert.match(source, /\[data-composer-card\]\s*>\s*div:last-child\s*\{[^}]*background-color:\s*var\(--dsh-darcula-composer-toolbar\)/);
  assert.doesNotMatch(source, /\[data-composer-seat\](?::has\([^)]*\))?\s*\{[^}]*\bbackground(?:-color|-image)?\s*:/);
  active.dispose();
});

test('conversation view tabs use the workbench palette, not the chat canvas', () => {
  const active = activate();
  const tokens = active.read();
  for (const mode of ['light', 'dark']) {
    const fill = tokens['--dsh-darcula-view-tab-active'][mode];
    assert.notEqual(fill, tokens['--dsw-alias-bg-base'][mode]);
    assert.notEqual(fill, tokens['--dsh-darcula-workbench'][mode]);
    assert.ok(contrast(tokens['--dsw-alias-label-primary'][mode], fill) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-state-business-primary'][mode], fill) >= 3);
    assert.ok(contrast(tokens['--dsw-alias-label-tertiary'][mode], tokens['--dsh-darcula-workbench'][mode]) >= 4.5);
  }
  const source = read(manifest.exports['./client']);
  assert.match(source, /\[data-conversation-tabs\]\s*>\s*\[role="tab"\]\s*\{[^}]*background-color:\s*var\(--dsh-darcula-workbench\)/);
  assert.match(source, /\[data-conversation-tabs\]\s*>\s*\[role="tab"\]\[aria-selected="true"\]\s*\{[^}]*background-color:\s*var\(--dsh-darcula-view-tab-active\)/);
  active.dispose();
});

for (const mode of ['light', 'dark']) {
  test(`${mode}: key text, button, and syntax pairs reach 4.5:1`, () => {
    const active = activate();
    const tokens = active.read();
    const check = (fg, bg) => {
      const color = tokens[fg][mode];
      const fill = tokens[bg][mode];
      const ratio = contrast(color, fill);
      assert.ok(ratio >= 4.5, `${fg} on ${bg}: ${ratio.toFixed(2)}:1`);
    };
    for (const bg of ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2',
      '--dsw-specific-sidebar-fill', '--dsw-menu-surface-fill', '--dsh-darcula-selection',
      '--dsw-specific-input-major', '--dsh-darcula-workbench', '--dsh-darcula-composer-toolbar',
      '--dsh-darcula-control', '--dsh-darcula-control-hover']) {
      check('--dsw-alias-label-primary', bg);
      check('--dsw-alias-label-secondary', bg);
    }
    check('--dsw-alias-label-tertiary', '--dsh-darcula-selection'); // Selected session timestamps.
    check('--dsw-alias-label-on-color', '--dsw-alias-button-info-fill');
    check('--dsw-alias-label-on-color', '--dsw-alias-button-info-hover');
    check('--dsw-alias-label-primary-foreground', '--dsw-alias-button-primary-fill');
    check('--dsw-alias-label-primary-foreground', '--dsw-alias-button-primary-hover');
    for (const name of Object.keys(tokens).filter((name) => name.startsWith('--shiki-token-'))) {
      check(name, '--shiki-background');
    }
    active.dispose();
  });
}
