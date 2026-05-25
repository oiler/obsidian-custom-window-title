# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Release tags omit the `v` prefix to match Obsidian's release pipeline requirements.

## [Unreleased]

## [0.1.0] - 2026-05-25

### Added

- Initial release.
- Sets the desktop window title to `Vault · Note` when a note is open.
- Falls back to `Vault` when no note is active.
- Updates on file open, active leaf change, and vault rename.
- 150ms debounce so rapid pane switching doesn't thrash the title.

[Unreleased]: https://github.com/oiler/obsidian-custom-window-title/compare/0.1.0...HEAD
[0.1.0]: https://github.com/oiler/obsidian-custom-window-title/releases/tag/0.1.0
