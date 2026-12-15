# Venetian Blind Card

A graphical Lovelace card for **venetian blinds** in Home Assistant. It draws the window with the blind and its slats, and you control it by dragging two handles directly on the picture:

- **bottom handle**: blind height (drag up to raise, down to lower)
- **right handle**: slat tilt (drag up to open, down to close)

**Use a photo of your own window.** Upload it right in the card editor, crop it to the glass, and the blind is drawn over your real window. Add a night photo too, or let the card dim the day photo after sunset. See [Your own window photo](#your-own-window-photo).

![Preview](images/preview.png)

*Left: a window photo uploaded in the editor. Middle: the same card after sunset, dimmed automatically. Right: the drawn sky used when no photo is set. Photo of Prague by [Alice](https://unsplash.com/@thewonderalice) on [Unsplash](https://unsplash.com/photos/e6fhEghzFJU).*

## Features

- A photo of your own window as the background, uploaded and cropped right in the card editor, plus an optional night photo
- Two handles on the picture at the same time, with a live percentage badge while dragging
- Only the handles react; tapping the picture does nothing, so the blind can't be moved by accident
- A command is sent only once you release the handle
- Automatic dimming after sunset (uses `sun.sun`)
- Any blind color: white, anthracite, wood or your own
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

Tips:

- Take the photo from inside, straight at the window, with the blind fully raised.
- Set **Aspect ratio** before uploading, so the crop frame has the right shape.

You can also enter an image address instead, e.g. a file in `/config/www` as `/local/window.jpg`, or a `media-source://` id from the media browser. If you replace a `/local/...` file with one of the same name, add `?v=2` to the URL to bypass the browser cache.

> The crop window is part of Home Assistant itself (the same one used for profile pictures). If a future Home Assistant version changes it, the editor falls back to a plain upload field without cropping.

## Installation

### HACS (custom repository)

1. HACS → ⋮ → **Custom repositories**
2. Repository: `https://github.com/michaljarosik/ha-venetian-blind-card`, type **Dashboard**
3. Find **Venetian Blind Card**, click **Download**
4. Reload the browser (the resource is added automatically)

### Manual

1. Copy `dist/venetian-blind-card.js` to `/config/www/venetian-blind-card.js`
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/venetian-blind-card.js` as a **JavaScript module**

> If you previously installed the card manually, remove the old resource after installing through HACS, otherwise the card is loaded twice.

## Configuration

Add the card from the card picker (**Venetian Blind Card**) and set it up in the visual editor, or use YAML:

```yaml
type: custom:venetian-blind-card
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
| `image_position` | string | `center` | CSS `background-position` of the image, e.g. `center bottom` |
| `aspect_ratio` | number | – | Window width / height, e.g. `0.84` for a tall window. Overrides `height` |
| `max_height` | number | `560` | Maximum height in px when `aspect_ratio` is used |
| `height` | number | `260` | Window height in px when `aspect_ratio` is not used |
| `tilt_after_lowering` | string | `device` | Slats after lowering the blind with the card: `device` (as the motor sets them), `keep` (previous angle, or fully open if they were closed) or `fixed` (see `lowered_tilt`) |
| `lowered_tilt` | number | `50` | Slat angle after lowering when `tilt_after_lowering: fixed`, 0–100 % (100 % = open) |
| `night_dim` | boolean | `true` | Dim the day photo after sunset when no `image_night` is set. In the editor this switch is shown only while there is no night photo |
| `show_frame` | boolean | `true` without image, `false` with image | Draw window frame lines |
| `color` | color | light grey | Color of the slats, head box and bottom rail. `[r, g, b]`, `"#rrggbb"` or `"rgb(r, g, b)"` |
| `invert_tilt` | boolean | `false` | For devices that report 0 % tilt as open. The card always shows 100 % = open |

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
| Position only (roller blinds, curtains) | sets exact height | hidden |
| Open / close only (e.g. Somfy RTS) | drag down closes, drag up opens | – |
| Tilt open / close only | – | drag up opens, drag down closes the slats |

Home Assistant defines 100 % tilt as open. If your slats close when the card says they open, enable `invert_tilt`.

## License

MIT
