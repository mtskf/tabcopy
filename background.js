chrome.action.onClicked.addListener(() => copyTabs());
chrome.commands.onCommand.addListener((command) => {
  if (command === "copy-tabs") copyTabs();
});

async function copyTabs() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const { delimiter = " " } = await chrome.storage.sync.get("delimiter");
  const urls = tabs.map((t) => t.url).join(delimiter);

  await ensureOffscreenDocument();
  await chrome.runtime.sendMessage({ type: "copy", text: urls });

  // Show badge feedback
  await chrome.action.setBadgeText({ text: "\u2713" });
  await chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
  setTimeout(() => chrome.action.setBadgeText({ text: "" }), 1500);
}

async function ensureOffscreenDocument() {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
  });
  if (contexts.length > 0) return;

  await chrome.offscreen.createDocument({
    url: "offscreen.html",
    reasons: ["CLIPBOARD"],
    justification: "Write tab URLs to clipboard",
  });
}
