(() => {
  const storageKey = "barbearia-theme";
  const root = document.documentElement;

  function readTheme() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved === "light" || saved === "dark" ? saved : "dark";
    } catch {
      return "dark";
    }
  }

  function applyTheme(theme, persist = false) {
    const normalized = theme === "light" ? "light" : "dark";
    root.dataset.theme = normalized;
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const nextTheme = normalized === "dark" ? "light" : "dark";
      const label = nextTheme === "light" ? "Tema claro" : "Tema escuro";
      button.setAttribute("aria-label", `Ativar ${label.toLocaleLowerCase("pt-BR")}`);
      button.setAttribute("aria-pressed", String(normalized === "light"));
      const text = button.querySelector("[data-theme-label]");
      if (text) text.textContent = label;
      const icon = button.querySelector("[aria-hidden='true']");
      if (icon) icon.textContent = normalized === "dark" ? "☼" : "☾";
    });
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", normalized === "dark" ? "#171512" : "#f5f1e8"
    );
    if (persist) {
      try { window.localStorage.setItem(storageKey, normalized); } catch { /* armazenamento indisponível */ }
    }
  }

  applyTheme(readTheme());
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-theme-toggle]");
    if (!button) return;
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });
})();