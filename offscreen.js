chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type !== "copy") return;

  const buf = document.getElementById("buf");
  buf.value = msg.text;
  buf.select();
  document.execCommand("copy");

  sendResponse({ ok: true });
});
