[![Made with pollinations.ai](https://raw.githubusercontent.com/pollinations/pollinations/main/packages/ui/src/brand/badge-made-with.svg)](https://pollinations.ai/?ref=badge)

# RoomFit — try furniture in your room before you buy

Found a sofa, lamp or rug you love? **RoomFit** shows it *in your room* before you spend anything. Add a photo of your space and the shop photo, and Pollinations image editing places the piece in your room — matched light, perspective and scale — so you can judge colour, size and vibe in context. It's a visualisation to help you decide, not a sizing guarantee.

RoomFit is built for Pollinations quest [#23943 — "Try it on before you buy"](https://github.com/pollinations/pollinations/issues/23943), with a furniture twist: most try-on tools put clothes on people; RoomFit puts furniture in rooms.

## Two parts

- **The fitting room** (`index.html`) — a single-page web app. Drop or pick a room photo and a furniture photo (or paste an image URL), optionally name the piece and choose where it should go, then press *Preview it in my room*. A before/after slider compares your room with the preview, and *Another variation* re-rolls the placement. Earlier previews stay as thumbnails.
- **The extension** (`extension/`, Manifest V3 for Chrome/Edge/Brave) — right-click any furniture photo on any shop page and choose **Try this in my room with RoomFit**. The fitting room opens with that image and the page title prefilled. On pages that block right-click menus, pressing `Alt+R` stashes the largest product image for the handoff instead. The extension sends only the image URL and page title — no browsing history, no tracking.

## How RoomFit uses Pollinations

- Sign-in is the Pollinations Pay drop-in (`<polli-connect>`): users sign in and pay from their own balance. No app key is needed.
- Each preview is one call to `POST https://gen.pollinations.ai/v1/images/edits` (multipart: your room photo as image 1, the furniture photo as image 2, a placement prompt, `response_format=b64_json`), authenticated with the key from `connectEl.apiKey`.
- The default model is `microsoft/mai-image-2.7-flash`, which is **not paid-only**, so the full default experience runs on quest credit. Other models can be picked in the page; they may need balance beyond quest credit.
- Photos are sent to the model for that one preview only. Nothing is uploaded anywhere else, and nothing is kept by the page.

## Run it

Serve the folder statically and open it:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

To use the extension: open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the `extension/` folder. Then right-click any furniture photo on a shop page.

## Honest limits

Image models can stretch proportions, merge colours, or invent details. RoomFit is a mood-and-fit visualisation — always check the shop's real dimensions before buying.

## Files

- `index.html` — the fitting room (drop/paste/URL inputs, placement & style controls, before/after compare, Pollinations wiring)
- `extension/manifest.json` — Manifest V3 shell (context menu + toolbar button)
- `extension/background.js` — opens the fitting room prefilled from a right-clicked image
- `extension/content.js` — `Alt+R` fallback handoff for pages that block context menus
- `icons/` — extension icons
- `screenshot.png` — the fitting room's real screen
