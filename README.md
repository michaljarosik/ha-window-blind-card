# Window Blind Card

A graphical Lovelace card for **venetian blinds** and **roller blinds** in Home Assistant. It draws the window with the blind, and you control it by dragging handles directly on the picture:

- **bottom handle**: blind height (drag up to raise, down to lower)
- **right handle**: slat tilt (drag up to open, down to close), shown only for venetian blinds

**Use a photo of your own window.** Upload it right in the card editor, crop it to the glass, and the blind is drawn over your real window. Add a night photo too, or let the card dim the day photo after sunset. See [Your own window photo](#your-own-window-photo).

![Preview](images/preview.png)

*Left: a window photo uploaded in the editor. Middle: the same card after sunset, dimmed automatically. Right: the drawn sky used when no photo is set. Photo of Prague by [Alice](https://unsplash.com/@thewonderalice) on [Unsplash](https://unsplash.com/photos/e6fhEghzFJU).*

![Roller blinds](images/roller.png)

*Roller blinds: a plain blind, a day & night blind with the shading handle, and a translucent linen blind. See [Roller blinds](#roller-blinds).*

## Features

- A photo of your own window as the background, uploaded and cropped right in the card editor, plus an optional night photo
- Venetian blinds with slats, or roller blinds in several fabrics (plain, linen, ribbed, day & night, or a photo of your own fabric), chosen automatically by the entity
- Two handles on the picture at the same time, with a live percentage badge while dragging
- Only the handles react; tapping the picture does nothing, so the blind can't be moved by accident
- A command is sent only once you release the handle
- Automatic dimming after sunset (uses `sun.sun`)
- Any blind color: white, anthracite, wood or your own
- Window frame bars of your choice: how many, where, how thick and in which color
- **Choose the slat angle after lowering**: many motors (e.g. Somfy) close the slats while moving down. The card can keep the previous angle or set a fixed angle of your choice
  - Somfy via **Overkiz**: uses `overkiz.set_cover_position_and_tilt`, so it happens in one move
  - any other integration: sets the position and restores the tilt once the blind stops
- Tapping the name opens the standard more-info dialog
- Visual editor, no YAML needed
- Interface in English, with Slovak and Czech translations following your Home Assistant language
- Works with most cover integrations, see [Supported covers](#supported-covers)

## Your own window photo

1. Edit the card and click **Background image**.
2. Choose a photo from your computer or phone.
3. A crop window opens, locked to the shape of the window in the card (`aspect_ratio`). Move and resize it so that only the window glass is inside, then confirm. Home Assistant stores the cropped photo, no file copying needed.
4. Optionally do the same for **Night image**.

If you leave **Aspect ratio** empty, the window in the card takes the shape of your cropped photo.

Tips:

- Take the photo from inside, straight at the window, with the blind fully raised.
- Set **Aspect ratio** before uploading, so the crop frame has the right shape.

You can also enter an image address instead, e.g. a file in `/config/www` as `/local/window.jpg`, or a `media-source://` id from the media browser. If you replace a `/local/...` file with one of the same name, add `?v=2` to the URL to bypass the browser cache.

> The crop window is part of Home Assistant itself (the same one used for profile pictures). If a future Home Assistant version changes it, the editor falls back to a plain upload field without cropping.

## Installation

### HACS (recommended)

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=michaljarosik&repository=ha-window-blind-card&category=plugin)

1. Open **HACS** and search for **Window Blind Card**
2. Open it and click **Download**
3. Reload the browser (the resource is added automatically)

### Manual

1. Copy `dist/window-blind-card.js` to `/config/www/window-blind-card.js`
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/window-blind-card.js` as a **JavaScript module**

> The card was called **Venetian Blind Card** before version 1.5.0. Dashboards that still use `type: custom:venetian-blind-card` keep working, but new cards use `custom:window-blind-card`.

> If you previously installed the card manually, remove the old resource after installing through HACS, otherwise the card is loaded twice.

## Configuration

Add the card from the card picker (**Window Blind Card**) and set it up in the visual editor, or use YAML:

```yaml
type: custom:window-blind-card
entity: cover.living_room_blinds
name: Living room
image: media-source://image_upload/0123456789abcdef
image_night: /local/window-living-room-night.jpg
aspect_ratio: 0.84
tilt_after_lowering: fixed
lowered_tilt: 60
color: "#464a50"
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | string | **required** | `cover.*` entity |
| `name` | string | friendly name | Card title |
| `image` | string | sky gradient | Background image: uploaded in the editor, or a URL such as `/local/window.jpg` |
| `image_night` | string | – | Image used after sunset, set the same way. When set, no artificial dimming is applied |
| `aspect_ratio` | number | shape of the photo | Window width / height, e.g. `0.84` for a tall window. Without it, the window takes the shape of the background photo (or uses `height` when there is no photo). Overrides `height` |
| `max_height` | number | `560` | Maximum height in px when `aspect_ratio` is used. In the editor under **Advanced** |
| `height` | number | `260` | Window height in px when `aspect_ratio` is not used. In the editor under **Advanced** |
| `blind_type` | string | `auto` | `venetian` (slats), `roller` (fabric) or `auto`: roller for covers without slat tilt, venetian otherwise |
| `fabric` | string | `plain` | Roller blind fabric: `plain`, `linen`, `ribbed`, `zebra` (day & night blind with sheer bands; with tilt support the right handle sets the shading) or `photo` (see `fabric_image`) |
| `fabric_image` | string | – | Photo of your own fabric or a printed blind for `fabric: photo`, uploaded in the editor or a URL. It covers the blind from the bottom rail up and moves with it |
| `fabric_image_repeat` | boolean | `false` | Repeat `fabric_image` as a pattern instead of covering the blind once, for a small photo of a fabric texture |
| `fabric_opacity` | number | `100` | Roller blind opacity in %: `100` is a blackout blind, lower values let the window show through like a screen or sheer blind |
| `tilt_after_lowering` | string | `device` | Slats after lowering the blind with the card: `device` (as the motor sets them), `keep` (previous angle, or fully open if they were closed) or `fixed` (see `lowered_tilt`) |
| `lowered_tilt` | number | `50` | Slat angle after lowering when `tilt_after_lowering: fixed`, 0–100 % (100 % = open) |
| `night_dim` | boolean | `true` | Dim the day photo after sunset when no `image_night` is set. In the editor this switch is shown only while there is no night photo |
| `show_frame` | boolean | `true` without image, `false` with image | Draw window frame bars, see [Window frame](#window-frame) |
| `frame_vertical` | number | `2` | Number of evenly spaced vertical bars |
| `frame_horizontal` | number | `0` | Number of evenly spaced horizontal bars |
| `frame_vertical_positions` | string or list | – | Vertical bar positions in % from the left, e.g. `"50"` or `[33, 66]`. Overrides `frame_vertical` |
| `frame_horizontal_positions` | string or list | – | Horizontal bar positions in % from the top, e.g. `"30"`. Overrides `frame_horizontal` |
| `frame_width` | number | `2` | Bar width in px |
| `frame_color` | color | semi-transparent white | Bar color, same formats as `color` |
| `color` | color | light grey | Color of the slats or the roller fabric, head box and bottom rail. `[r, g, b]`, `"#rrggbb"` or `"rgb(r, g, b)"` |
| `slat_spacing` | number | `13` | Distance between slats in px (6–60). Wider spacing draws fewer, deeper slats, like wide 80 mm slats instead of narrow 25 mm ones |
| `invert_tilt` | boolean | `false` | For devices that report 0 % tilt as open. The card always shows 100 % = open |

## Roller blinds

Covers without slat tilt (roller blinds, many curtains and screens) are drawn as one piece of fabric with a bottom rail, and the tilt handle is hidden. The card decides this from the entity; set `blind_type` to override it, e.g. `venetian` for a venetian blind that can only open and close (Somfy RTS), or `roller` for a roller blind whose integration also reports tilt.

```yaml
type: custom:window-blind-card
entity: cover.bedroom_roller_blind
blind_type: roller
fabric: linen
fabric_opacity: 75
color: "#e8dcc8"
```

Fabrics: `plain` (no texture), `linen`, `ribbed`, `zebra`, a day & night blind whose sheer bands let the photo show through, and `photo`: upload a photo of your own fabric or printed blind in the editor (it appears once you pick **Your own photo**). The photo hangs from the bottom rail, so it moves with the blind: a raised blind shows only the bottom of the picture. For a small sample of a fabric texture, turn on **Repeat the photo as a pattern**. For a day & night blind (`fabric: zebra`) whose integration reports tilt, the right handle stays visible and slides the bands: up opens the sheer bands, down shades fully. The card shows this as *shading* (0 % = sheer bands open, 100 % = fully shaded). If your blind shades the other way round, enable `invert_tilt`.

`fabric_opacity` sets how much of the window shows through: `100` for a blackout blind, around `40` for a light screen. Each card has its own setting. In the editor, the fabric, its color and opacity appear once the card is a roller blind, and the slat options are hidden.

## Window frame

Without a photo, the card draws two thin vertical bars so the empty window looks like a window. With a photo the frame is usually already in the picture, so it is off by default. Turn on **Show window frame bars** to set it up:

```yaml
show_frame: true
frame_vertical: 1                  # one bar in the middle
frame_horizontal_positions: "30"   # a transom 30 % from the top
frame_width: 6
frame_color: "#f0f0f0"
```

Evenly spaced bars are set by count; exact positions are under **Advanced** in the editor.

## Colors

![Color examples](images/colors.png)

```yaml
color: "#ffffff"        # white
color: "#464a50"        # anthracite
color: [170, 120, 75]   # wood
```

The visual editor offers a color picker.

## Supported covers

The card uses the standard Home Assistant `cover` actions, so it does not depend on a specific brand. What it can do follows what the integration supports:

| Your cover supports | Bottom handle | Right handle |
| --- | --- | --- |
| Position and tilt position | sets exact height | sets exact slat angle |
| Position only (roller blinds, curtains) | sets exact height | hidden, drawn as a roller blind |
| Open / close only (e.g. Somfy RTS) | drag down closes, drag up opens | hidden; drawn as a roller blind unless `blind_type: venetian` |
| Tilt open / close only | – | drag up opens, drag down closes the slats |

Home Assistant defines 100 % tilt as open. If your slats close when the card says they open, enable `invert_tilt`.

## Support

If the card is useful to you, you can buy me a coffee on Ko-fi. Thank you!

[![Support me on Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20me-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/michal_jar)

## License

MIT
