# Custom Window Title

An Obsidian plugin that sets the desktop window title to `Vault · Note` so you can tell vaults and notes apart from your OS window list, dock, or Alt-Tab switcher.

By default Obsidian shows only the vault name in the window title. If you keep more than one vault open, or you rely on the window title to find a note in your window switcher, that isn't enough. This plugin appends the active note's name.

## Features

- Shows `Vault · Note` whenever a note is open.
- Falls back to just `Vault` when no note is active (settings, graph view, empty pane).
- Updates on file open, pane switch, and rename.
- Debounced so rapid pane switching doesn't thrash the title.
- Desktop only. The window title doesn't exist on mobile.

## Install

### From the Community Plugins directory

1. In Obsidian, open **Settings → Community plugins**.
2. Turn off **Restricted mode** if it's on.
3. Click **Browse**, search for `Custom Window Title`, and install.
4. Enable it under **Installed plugins**.

### Manually

1. Download `manifest.json` and `main.js` from the [latest release](https://github.com/oiler/obsidian-custom-window-title/releases).
2. Create a folder at `<vault>/.obsidian/plugins/custom-window-title/`.
3. Drop both files into that folder.
4. In Obsidian, open **Settings → Community plugins** and enable **Custom Window Title**.

### Via BRAT

1. Install the [BRAT](https://github.com/TfTHacker/obsidian42-brat) plugin.
2. Add `oiler/obsidian-custom-window-title` as a beta plugin.

## How it works

The plugin listens for `active-leaf-change`, `file-open`, and vault `rename` events, then sets `document.title` to the vault name followed by the active note's basename. Updates are debounced by 150ms.

That's the whole plugin. No settings, no network calls, no data stored.

## Development

This is a single-file plugin with no build step. `main.js` is the source. To work on it:

1. Clone this repo into `<vault>/.obsidian/plugins/custom-window-title/`.
2. Edit `main.js`.
3. Reload Obsidian (Cmd/Ctrl-R in the developer console, or disable/enable the plugin).

## Releasing

Releases are handled by `.github/workflows/release.yml`. To cut a new version:

1. Bump `version` in `manifest.json`.
2. Add a matching line to `versions.json` mapping the new plugin version to the minimum Obsidian version it requires.
3. Move entries from `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) into a new dated section for the version.
4. Commit, then tag and push:
   ```
   git tag 0.1.0
   git push origin 0.1.0
   ```

The workflow verifies the tag matches `manifest.json`, then creates a GitHub release with `manifest.json` and `main.js` attached. Obsidian's pipeline requires the tag to match the manifest version exactly — no `v` prefix.

## License

[MIT](LICENSE)
