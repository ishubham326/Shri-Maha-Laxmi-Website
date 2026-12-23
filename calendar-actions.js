(() => {
  const install = document.getElementById("install-calendar");
  const standalone = matchMedia("(display-mode: standalone)");
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  document.getElementById("apple-steps").hidden = !ios;
  document.getElementById("browser-steps").hidden = ios;

  let pendingInstall;
  let installed = false;
  function updateInstallButton() {
    install.hidden = installed || standalone.matches || !!navigator.standalone;
  }
  updateInstallButton();
  standalone.addEventListener("change", updateInstallButton);
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    pendingInstall = event;
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    pendingInstall = null;
    updateInstallButton();
  });
  install.addEventListener("click", async () => {
    if (pendingInstall) {
      const request = pendingInstall;
      pendingInstall = null;
      try {
        await request.prompt();
        return;
      } catch {
        // A browser can revoke the prompt before the user taps the button.
      }
    }
    document.getElementById("install-help").showModal();
  });

  const feed = document.getElementById("feed-url");
  const status = document.getElementById("copy-status");
  const webcal = feed.value.replace(/^https:/, "webcal:");
  document.getElementById("apple-calendar").href = webcal;
  document.getElementById("google-calendar").href =
    "https://calendar.google.com/calendar/render?cid=" + encodeURIComponent(webcal);
  document.getElementById("outlook-calendar").href =
    "https://outlook.live.com/calendar/0/addfromweb?" +
    new URLSearchParams({ url: feed.value, name: "Shri Maha Laxmi Hindu Calendar" });

  feed.addEventListener("click", () => feed.select());
  document.getElementById("copy-feed").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(feed.value);
      status.textContent = "Subscription URL copied.";
    } catch {
      feed.focus();
      feed.select();
      status.textContent = "URL selected. Use your device’s Copy command.";
    }
  });
  document.getElementById("subscribe-calendar").addEventListener("close", () => {
    status.textContent = "";
  });
})();
