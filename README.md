![PhotoSwipe Download Button](assets/banner.svg)

# PhotoSwipe Download Button

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Piwigo](https://img.shields.io/badge/Piwigo-15%20%7C%2016-orange)
![Downloads](https://img.shields.io/badge/downloads-~1.5k-success)
![License](https://img.shields.io/badge/license-GPLv2-lightgrey)

Add a one-click **Download** button to Piwigo's PhotoSwipe viewer so visitors grab the original image without leaving the lightbox.

## Features

- One-click download of the **original file** straight from the PhotoSwipe top bar.
- No need to open the photo's standalone page first.
- Tracks the active slide automatically as the user swipes.
- Lightweight: drop-in, zero configuration, no settings page.
- Translatable (ships with `en_UK` and `fr_FR`).

## How it works

The plugin injects a download button into the PhotoSwipe top bar. Clicking it downloads the original file for the slide currently on screen.

## Compatibility

Requires a Piwigo theme that uses **PhotoSwipe v4** with static `.pswp` markup — e.g. **Bootstrap Darkroom** (whose bundled Font Awesome also supplies the button icon). Tested on Piwigo 16.4 (works on Piwigo 15 & 16).

It does not yet support PhotoSwipe v5 (a full rewrite with a different DOM and plugin API), so themes shipping v5 are out of scope for now — on those, the button simply does not appear (no error).

## Installation

**From the admin gallery (recommended)**

1. Go to **Administration → Plugins → Manage**.
2. Find *PhotoSwipe Download Button*, click **Install**.

**Manually**

1. Download the latest release and extract it into your Piwigo `plugins/` directory.
2. Ensure the folder is named `piwigo-photoswipe-download-button`.

**Activate**

In **Plugins → Manage**, click **Activate**. The button appears in the PhotoSwipe viewer immediately.

## Changelog

**1.1.0**
- Fix: the bundled translations never loaded (`load_language` pointed at the core language dir instead of the plugin) — French now works.
- Add: `en_UK` as the default/fallback language.
- Improve: build the JS language object with `json_encode` (safe, accent-friendly).
- Improve: accessible button (`aria-label`) and capture the current slide's URL on open without waiting for a swipe.

**1.0.1** — Improved download process using the HTML `download` attribute.

## Contributing

Issues and pull requests welcome at [github.com/Adridot/piwigo-photoswipe-download-button](https://github.com/Adridot/piwigo-photoswipe-download-button). Keep it simple and theme-friendly.

## License

Released under the [GPLv2](LICENSE).
