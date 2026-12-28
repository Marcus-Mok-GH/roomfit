// RoomFit content script (optional helper).
// The context-menu flow needs no injection — the image URL arrives via the
// menu click. This script only helps when a shop page blocks right-click
// menus: pressing Alt+R on a page stashes the largest product-looking image
// under the cursor's neighbourhood for the fitting room handoff.
(() => {
  if (window.__roomfitInjected) return;
  window.__roomfitInjected = true;

  document.addEventListener("keydown", (event) => {
    if (!event.altKey || event.key.toLowerCase() !== "r") return;
    const imgs = [...document.images]
      .filter((img) => img.naturalWidth >= 200 && img.naturalHeight >= 200)
      .sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight);
    const best = imgs[0];
    if (!best) return;
    try {
      sessionStorage.setItem(
        "roomfit:handoff",
        JSON.stringify({ item: best.currentSrc || best.src, title: document.title }),
      );
    } catch {
      /* storage unavailable — the fitting room still works manually */
    }
  });
})();
