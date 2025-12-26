const btn = document.getElementById("toggle");

function updateUI(enabled) {
  btn.textContent = enabled ? "ON 💕" : "OFF 💤";
  btn.className = enabled ? "on" : "off";
}

chrome.storage.sync.get(["enabled"], (data) => {
  const enabled = data.enabled !== false;
  updateUI(enabled);
});

btn.addEventListener("click", () => {
  chrome.storage.sync.get(["enabled"], (data) => {
    const newState = !(data.enabled !== false);
    chrome.storage.sync.set({ enabled: newState }, () => {
      updateUI(newState);
      chrome.tabs.reload();
    });
  });
});
