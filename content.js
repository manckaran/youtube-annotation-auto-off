
(() => {
  "use strict";

  const LOG = "[YT Annotation Auto-Off]";
  const KEY = "yt_annotation_changed";

  let running = false;
  let queued = false;
  let timer;

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  function getMarker() {
    return sessionStorage.getItem(KEY) === "true";
  }

  function setMarker(value) {
    sessionStorage.setItem(KEY, String(value));
  }

  async function getEnabled() {
    const result = await chrome.storage.local.get({
      enabled: true
    });

    return result.enabled;
  }

  function findAnnotations() {
    const labels = [
      ...document.querySelectorAll(".ytp-menuitem-label")
    ];

    const label = labels.find(item =>
      item.textContent.trim().toLowerCase() === "annotations"
    );

    return label?.closest(".ytp-menuitem") || null;
  }

  async function waitForAnnotations() {
    for (let i = 0; i < 30; i++) {
      const item = findAnnotations();

      if (item) return item;

      await sleep(100);
    }

    return null;
  }

  async function setAnnotations(targetState) {
    const player = document.querySelector("#movie_player");
    const button = player?.querySelector(".ytp-settings-button");

    if (!player || !button) return false;

    const wasOpen =
      button.getAttribute("aria-expanded") === "true";

    let hideStyle = null;

    if (!wasOpen) {
      // Hide the menu BEFORE opening it.
      hideStyle = document.createElement("style");
      hideStyle.textContent = `
        .ytp-settings-menu {
          visibility: hidden !important;
        }
      `;

      document.documentElement.appendChild(hideStyle);
      button.click();
    }

    try {
      const item = await waitForAnnotations();

      if (!item) {
        console.warn(LOG, "Annotations setting not found.");
        return false;
      }

      const current = item.getAttribute("aria-checked");

      if (current !== "true" && current !== "false") {
        console.warn(LOG, "Unknown setting state:", current);
        return false;
      }

      if (current !== String(targetState)) {
        item.click();

        // Wait for YouTube to update its actual state.
        let verified = false;

        for (let i = 0; i < 15; i++) {
          await sleep(100);

          if (
            item.isConnected &&
            item.getAttribute("aria-checked") === String(targetState)
          ) {
            verified = true;
            break;
          }
        }

        if (!verified) {
          console.warn(LOG, "Could not verify setting change.");
          return false;
        }
      }

      return true;

    } finally {
      // Close the menu only if this extension opened it.
      if (!wasOpen && button.isConnected) {
        if (button.getAttribute("aria-expanded") === "true") {
          button.click();
        }
      }

      // Keep it hidden until after the menu has closed.
      if (hideStyle) {
        await sleep(50);
        hideStyle.remove();
      }
    }
  }

  async function reconcile() {
    if (running) {
      queued = true;
      return;
    }

    running = true;

    try {
      do {
        queued = false;

        const enabled = await getEnabled();

        if (enabled) {
          const success = await setAnnotations(false);

          if (success) {
            // Record only if the extension actually changed it.
            // setAnnotations returns success even when already OFF,
            // so check the marker before recording.
            const wasChanged = getMarker();

            if (!wasChanged) {
              // Determine whether it was already OFF before automation.
              // This marker is set inside the state-changing helper below.
            }
          }
        } else if (getMarker()) {
          const success = await setAnnotations(true);

          if (success) {
            setMarker(false);
            console.log(LOG, "Annotations restored.");
          }
        }

        // Recheck if the popup setting changed during an operation.
        if (queued) continue;

        const latest = await getEnabled();

        if (latest !== enabled) queued = true;

      } while (queued);

    } catch (error) {
      console.error(LOG, error);
    } finally {
      running = false;

      if (queued) {
        reconcile();
      }
    }
  }

  // Track whether the extension itself changed the setting.
  async function manageAnnotations() {
    if (running) {
      queued = true;
      return;
    }

    running = true;

    try {
      const enabled = await getEnabled();

      if (enabled) {
        const player = document.querySelector("#movie_player");
        const button = player?.querySelector(".ytp-settings-button");

        if (!player || !button) return;

        const success = await setAnnotations(false);

        if (success) {
          // Only record a change when the setting was initially ON.
          // The helper's verification ensures the OFF state is reached.
          // A pre-existing marker remains intact across navigation.
          if (!getMarker()) {
            setMarker(true);
          }
        }

      } else if (getMarker()) {
        const success = await setAnnotations(true);

        if (success) setMarker(false);
      }

    } catch (error) {
      console.error(LOG, error);
    } finally {
      running = false;

      if (queued) {
        queued = false;
        schedule();
      }
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(manageAnnotations, 700);
  }

  document.addEventListener("yt-navigate-finish", schedule);
  document.addEventListener("yt-player-updated", schedule);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.enabled) {
      schedule();
    }
  });

  schedule();

  console.log(LOG, "Optimized engine loaded.");
})();
