# Feed Blocker for X

After the new X update, my old feed blocker extension stopped working, so I made this one that now works properly.

## Modes

| Mode | What it hides |
|---|---|
| **Hide All** (default) | Home feed, Explore, news, trends and "Who to follow" |
| **Hide Home** | Home feed only |
| **Show All** | Nothing |

Your choice is remembered.

## Install from source

1. Download this repo (**Code > Download ZIP**) and unzip it somewhere permanent.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that contains `manifest.json`.
4. Reload any open X tabs.

## How it works

- `content.js` stores the current mode and page as attributes on the `<html>` element, and adds the buttons.
- `hide.css` hides elements based on those attributes.
- `manifest.json` runs both on x.com only.

There is no build step and there are no dependencies.

## If X changes its layout

The selectors in `hide.css` are the first thing to check. Issues and pull requests are welcome.

## Privacy

No data is collected. See [PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE)

Not affiliated with X Corp.
