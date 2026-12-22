<p align="center">
  <a href="https://dasher.thechels.uk/"><img src="images/dasher-app-icon.png" alt="Dasher app icon" width="128" height="128"></a>
</p>

<h1 align="center">Dasher: a dashboard for Apple TV</h1>

<p align="center">
  <strong>Your home, at a glance, on the big screen.</strong><br>
  <a href="https://dasher.thechels.uk/">dasher.thechels.uk</a>
</p>

---

Dasher turns your Apple TV into a calm dashboard: a HomeKit camera, Apple Weather, your calendar, RSS and Atom
feeds, GitHub alerts and Apple Music on a 4 by 3 grid of tiles, laid out from your iPhone or iPad and synced through
your own iCloud.

Free, with no ads, no accounts, no tracking and no servers of its own.

## Features

| | |
| --- | --- |
| **Camera** | A live view of a HomeKit camera. Never recorded, never stored. |
| **Weather** | Now, the hours and days ahead, rain, sunrise and sunset, from Apple Weather. |
| **Feeds** | The latest posts from any RSS or Atom feed. |
| **Calendar** | Today's and tomorrow's events, shared from your iPhone. |
| **GitHub** | Dependabot, code scanning and secret scanning alerts, issues and pull requests. |
| **Music** | Play, pause and skip the Music app, or shuffle a playlist. |
| **Smart stacks** | Several tiles in one place take turns, and anything new comes to the front. |
| **News ticker** | Today's posts from up to five feeds along the bottom. |
| **Themes** | Ink and orange, Graphite and sage, Plum and peach, Christmas, or your own. |
| **Fireplace** | A log fire tile. |
| **Aquarium** | Fish, seaweed and bubbles. |

## Pricing and requirements

- **Free**, with every tile and theme included, and a tip jar
- Apple TV with tvOS 27 or later
- iPhone or iPad with iOS or iPadOS 27 or later, signed in to the same iCloud account

---

## About this repository

The source of [dasher.thechels.uk](https://dasher.thechels.uk/): static HTML and CSS deployed to GitHub Pages by
[`.github/workflows/pages.yml`](.github/workflows/pages.yml) on every push to `main`. Dependabot keeps the
workflow's actions up to date.

### Design

The page is a cosy living room. The hero is one inline SVG (wall, window, plant, sideboard, floor lamp, picture and
the back of a sofa) with the TV's screen laid over it as HTML, so the dashboard on it is real text and scales with
the page (container query units). On load the TV flickers through static (a small canvas of noise) and powers on;
then the smart stack rotates, the ticker scrolls and the TV changes theme every few seconds until someone picks one
from the TV theme buttons. The lamp glows softly, and the TV's light spills onto the wall in its theme's accent.

Light mode is the room by day (blue sky, clouds, the lamp barely on); dark mode is the evening (moon, stars, the lamp
lit). The page's own colours are Dasher's Ink and orange theme. The tokens are the `:root` blocks at the top of
`styles.css`; the four TV themes are the `.scene[data-tv]` rules, with the app's own palettes. `theme.js` sets
`data-theme` on `<html>` before the page paints, as on the other app sites.

With `prefers-reduced-motion`, the TV is simply on: no static, no rotation, no scrolling, no glow, and the theme
buttons switch straight away. Without JavaScript the TV is on too. The animations pause when the room scrolls out of
view or the tab is hidden.

`dasher.js` runs the TV. `images/dasher-app-icon.svg` is the app icon (the reindeer from the app's `AppIcon.icon`
layers) on the tvOS icon's navy; the PNG and `favicon.ico` are made from it with `rsvg-convert`.
`images/og-image.png` (1200 x 630) is the headline beside the room.

© 2026 Dasher · [thechels.uk](https://thechels.uk/)
