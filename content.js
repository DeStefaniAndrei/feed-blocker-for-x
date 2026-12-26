(() => {
  const MODES = { all: "Hide All", home: "Hide Home", show: "Show All" };
  const root = document.documentElement;
  let buttons = {};
  let host;

  function setMode(mode) {
    if (!MODES[mode]) mode = "all";
    root.dataset.xfbMode = mode;
    for (const [key, button] of Object.entries(buttons)) {
      button.setAttribute("aria-pressed", String(key === mode));
    }
  }

  // X changes pages without reloading, so the current page is re-checked often.
  function updatePage() {
    const path = location.pathname;
    // The post composer opens on top of the current page: keep what was there.
    if (path.startsWith("/compose/") && root.dataset.xfbPage) return;
    const page = /^\/(home\/?)?$/.test(path) ? "home"
      : /^\/explore(\/|$)/.test(path) ? "explore"
      : "other";
    if (root.dataset.xfbPage !== page) root.dataset.xfbPage = page;
  }

  function buildBar() {
    host = document.createElement("div");
    host.id = "xfb-bar";
    host.style.cssText = "position:fixed;top:10px;right:16px;z-index:2147483647";
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = `
      div { display: flex; overflow: hidden; border-radius: 6px; background: #e8f0f6;
            box-shadow: 0 1px 4px rgb(0 0 0 / .25); }
      button { border: 0; padding: 6px 9px; background: none; color: #0f1419;
               font: 12px system-ui, sans-serif; cursor: pointer; }
      button:hover { background: #d3e2ed; }
      button[aria-pressed="true"] { background: #0f6cbd; color: #fff; }
      button:focus-visible { outline: 2px solid #0f1419; outline-offset: -3px; }`;
    const bar = document.createElement("div");
    for (const [mode, label] of Object.entries(MODES)) {
      const button = document.createElement("button");
      button.textContent = label;
      button.addEventListener("click", () => {
        setMode(mode);
        chrome.storage.local.set({ mode });
      });
      buttons[mode] = button;
      bar.append(button);
    }
    shadow.append(style, bar);
    setMode(root.dataset.xfbMode);
  }

  function tick() {
    updatePage();
    if (document.body && !host) buildBar();
    if (host && !host.isConnected) root.append(host);
  }

  setMode("all"); // hidden until the saved choice loads, so the feed never flashes
  chrome.storage.local.get("mode").then(({ mode }) => setMode(mode));
  // Keeps several open X tabs in step.
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.mode) setMode(changes.mode.newValue);
  });

  tick();
  new MutationObserver(tick).observe(root, { childList: true, subtree: true });
  setInterval(tick, 500);
})();
