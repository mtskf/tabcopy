const radios = document.querySelectorAll('input[name="delimiter"]');
const savedMsg = document.getElementById("saved");

chrome.storage.sync.get("delimiter", ({ delimiter = " " }) => {
  for (const radio of radios) {
    radio.checked = radio.value === delimiter;
  }
});

for (const radio of radios) {
  radio.addEventListener("change", () => {
    chrome.storage.sync.set({ delimiter: radio.value }, () => {
      savedMsg.classList.add("visible");
      setTimeout(() => savedMsg.classList.remove("visible"), 1200);
    });
  });
}
