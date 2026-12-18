
const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

chrome.storage.local.get(
  { enabled: true },
  ({ enabled }) => {
    toggle.checked = enabled;
    updateStatus(enabled);
  }
);

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;

  chrome.storage.local.set({ enabled }, () => {
    updateStatus(enabled);
  });
});

function updateStatus(enabled) {
  status.textContent = enabled
    ? "Protection enabled"
    : "Protection paused";
}
