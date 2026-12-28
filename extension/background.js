// RoomFit background: right-click a furniture photo on a shop page and the
// fitting room opens with that image (and the page title) prefilled.
const FITTING_ROOM = "https://marcus-mok-gh.github.io/roomfit/";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "roomfit-try",
    title: "Try this in my room with RoomFit",
    contexts: ["image"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "roomfit-try") return;
  const params = new URLSearchParams();
  if (info.srcUrl) params.set("item", info.srcUrl);
  if (tab && tab.title) params.set("title", tab.title);
  if (tab && tab.id != null) params.set("tab", String(tab.id));
  const url = `${FITTING_ROOM}?${params.toString()}`;
  if (tab && tab.id != null) {
    chrome.tabs.create({ url });
  } else {
    chrome.tabs.create({ url });
  }
});

// Toolbar button: open the fitting room with nothing prefilled.
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: FITTING_ROOM });
});
