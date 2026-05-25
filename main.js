const { Plugin } = require("obsidian");

module.exports = class CustomWindowTitlePlugin extends Plugin {
  async onload() {
    this.updateTimer = null;

    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.scheduleTitleUpdate())
    );

    this.registerEvent(
      this.app.workspace.on("file-open", () => this.scheduleTitleUpdate())
    );

    this.registerEvent(
      this.app.vault.on("rename", () => this.scheduleTitleUpdate())
    );

    this.scheduleTitleUpdate();
  }

  onunload() {
    if (this.updateTimer !== null) {
      window.clearTimeout(this.updateTimer);
    }
  }

  scheduleTitleUpdate() {
    if (this.updateTimer !== null) {
      window.clearTimeout(this.updateTimer);
    }

    this.updateTimer = window.setTimeout(() => {
      this.updateWindowTitle();
      this.updateTimer = null;
    }, 150);
  }

  updateWindowTitle() {
    const file = this.app.workspace.getActiveFile();
    const vaultName = this.app.vault.getName();

    if (file && file.basename) {
      document.title = `${vaultName} · ${file.basename}`;
    } else {
      document.title = vaultName;
    }
  }
};