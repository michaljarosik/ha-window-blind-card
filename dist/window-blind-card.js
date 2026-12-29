/*
 * Window Blind Card – graphical Lovelace card for venetian and roller blinds
 * https://github.com/michaljarosik/ha-window-blind-card
 * MIT License
 */

const CARD_VERSION = "1.5.2";

const TRANSLATIONS = {
  en: {
    height: "height",
    slats: "slats",
    shading: "shading",
    badge_height: "Height",
    badge_slats: "Slats",
    badge_shading: "Shading",
    open: "Open",
    close: "Close",
    unavailable: "unavailable",
    missing_entity: "Please define an entity",
    description: "Graphical control of venetian and roller blinds over a photo of your window",
    editor: {
      entity: "Entity",
      name: "Name",
      image: "Background image",
      image_night: "Night image",
      image_url: "…or image URL",
      crop_hint: "After choosing a photo you can crop it to the window glass.",
      aspect_ratio: "Aspect ratio (width / height)",
      height: "Height in px (used without aspect ratio)",
      tilt_after_lowering: "Slats after lowering",
      tilt_after_lowering_device: "As the motor sets them",
      tilt_after_lowering_keep: "Keep the previous angle",
      tilt_after_lowering_fixed: "Fixed angle",
      lowered_tilt: "Slat angle after lowering (100 % = open)",
      night_dim: "Dim the day photo after sunset",
      show_frame: "Show window frame bars",
      blind_type: "Blind type",
      blind_type_auto: "Automatic (by the entity)",
      blind_type_venetian: "Venetian blind (slats)",
      blind_type_roller: "Roller blind",
      frame_vertical: "Vertical bars",
      frame_horizontal: "Horizontal bars",
      frame_width: "Bar width",
      frame_color: "Frame color",
      advanced: "Advanced",
      max_height: "Maximum height in px (with aspect ratio)",
      frame_vertical_positions: "Vertical bar positions in % from the left, e.g. 50 or 33, 66",
      frame_horizontal_positions: "Horizontal bar positions in % from the top, e.g. 30",
      invert_tilt: "Invert slat direction (0 % = open)",
      color: "Blind color",
      color_roller: "Roller blind color",
      slat_spacing: "Slat spacing",
      fabric: "Fabric",
      fabric_plain: "Plain, no texture",
      fabric_linen: "Linen",
      fabric_ribbed: "Ribbed",
      fabric_zebra: "Day & night (zebra)",
      fabric_photo: "Your own photo",
      fabric_image: "Fabric photo",
      fabric_image_repeat: "Repeat the photo as a pattern",
      fabric_hint: "A photo of the fabric or a printed blind. It covers the blind from the bottom rail up and moves with it.",
      fabric_opacity: "Fabric opacity (100 % = blackout)",
    },
  },
  sk: {
    height: "výška",
    slats: "lamely",
    shading: "zatienenie",
    badge_height: "Výška",
    badge_slats: "Lamely",
    badge_shading: "Zatienenie",
    open: "Otvoriť",
    close: "Zavrieť",
    unavailable: "nedostupné",
    missing_entity: "Zadaj entitu",
    description: "Grafické ovládanie žalúzií a roliet nad fotkou tvojho okna",
    editor: {
      entity: "Entita",
      name: "Názov",
      image: "Obrázok pozadia",
      image_night: "Nočný obrázok",
      image_url: "…alebo adresa obrázka",
      crop_hint: "Po výbere fotky ju môžeš orezať len na sklo okna.",
      aspect_ratio: "Pomer strán (šírka / výška)",
      height: "Výška v px (keď nie je zadaný pomer strán)",
      tilt_after_lowering: "Lamely po stiahnutí",
      tilt_after_lowering_device: "Podľa motora",
      tilt_after_lowering_keep: "Ponechať predchádzajúci uhol",
      tilt_after_lowering_fixed: "Pevný uhol",
      lowered_tilt: "Uhol lamiel po stiahnutí (100 % = otvorené)",
      night_dim: "Stmaviť dennú fotku po západe slnka",
      show_frame: "Zobraziť priečky okna",
      blind_type: "Typ tienenia",
      blind_type_auto: "Automaticky (podľa entity)",
      blind_type_venetian: "Žalúzie (lamely)",
      blind_type_roller: "Roleta",
      frame_vertical: "Zvislé priečky",
      frame_horizontal: "Vodorovné priečky",
      frame_width: "Hrúbka priečok",
      frame_color: "Farba rámu",
      advanced: "Rozšírené",
      max_height: "Maximálna výška v px (s pomerom strán)",
      frame_vertical_positions: "Pozície zvislých priečok v % zľava, napr. 50 alebo 33, 66",
      frame_horizontal_positions: "Pozície vodorovných priečok v % zhora, napr. 30",
      invert_tilt: "Otočiť smer lamiel (0 % = otvorené)",
      color: "Farba žalúzií",
      color_roller: "Farba rolety",
      slat_spacing: "Rozostup lamiel",
      fabric: "Poťah",
      fabric_plain: "Bez textúry",
      fabric_linen: "Ľan",
      fabric_ribbed: "Rebrovaný",
      fabric_zebra: "Deň a noc (zebra)",
      fabric_photo: "Vlastná fotka",
      fabric_image: "Fotka látky",
      fabric_image_repeat: "Opakovať fotku ako vzor",
      fabric_hint: "Fotka látky alebo potlače rolety. Pokryje roletu od spodnej lišty nahor a posúva sa spolu s ňou.",
      fabric_opacity: "Krytie látky (100 % = nepriehľadná)",
    },
  },
  cs: {
    height: "výška",
    slats: "lamely",
    shading: "zastínění",
    badge_height: "Výška",
    badge_slats: "Lamely",
    badge_shading: "Zastínění",
    open: "Otevřít",
    close: "Zavřít",
    unavailable: "nedostupné",
    missing_entity: "Zadejte entitu",
    description: "Grafické ovládání žaluzií a rolet nad fotkou vašeho okna",
    editor: {
      entity: "Entita",
      name: "Název",
      image: "Obrázek pozadí",
      image_night: "Noční obrázek",
      image_url: "…nebo adresa obrázku",
      crop_hint: "Po výběru fotky ji můžete oříznout jen na sklo okna.",
      aspect_ratio: "Poměr stran (šířka / výška)",
      height: "Výška v px (když není zadán poměr stran)",
      tilt_after_lowering: "Lamely po stažení",
      tilt_after_lowering_device: "Podle motoru",
      tilt_after_lowering_keep: "Ponechat předchozí úhel",
      tilt_after_lowering_fixed: "Pevný úhel",
      lowered_tilt: "Úhel lamel po stažení (100 % = otevřené)",
      night_dim: "Ztmavit denní fotku po západu slunce",
      show_frame: "Zobrazit příčky okna",
      blind_type: "Typ stínění",
      blind_type_auto: "Automaticky (podle entity)",
      blind_type_venetian: "Žaluzie (lamely)",
      blind_type_roller: "Roleta",
      frame_vertical: "Svislé příčky",
      frame_horizontal: "Vodorovné příčky",
      frame_width: "Tloušťka příček",
      frame_color: "Barva rámu",
      advanced: "Rozšířené",
      max_height: "Maximální výška v px (s poměrem stran)",
      frame_vertical_positions: "Pozice svislých příček v % zleva, např. 50 nebo 33, 66",
      frame_horizontal_positions: "Pozice vodorovných příček v % shora, např. 30",
      invert_tilt: "Otočit směr lamel (0 % = otevřené)",
      color: "Barva žaluzií",
      color_roller: "Barva rolety",
      slat_spacing: "Rozestup lamel",
      fabric: "Potah",
      fabric_plain: "Bez textury",
      fabric_linen: "Len",
      fabric_ribbed: "Žebrovaný",
      fabric_zebra: "Den a noc (zebra)",
      fabric_photo: "Vlastní fotka",
      fabric_image: "Fotka látky",
      fabric_image_repeat: "Opakovat fotku jako vzor",
      fabric_hint: "Fotka látky nebo potisku rolety. Pokryje roletu od spodní lišty nahoru a posouvá se spolu s ní.",
      fabric_opacity: "Krytí látky (100 % = neprůhledná)",
    },
  },
};

function lang(hass) {
  const l = ((hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en")
    .toLowerCase()
    .split("-")[0];
  return TRANSLATIONS[l] ? l : "en";
}

function t(hass, key) {
  const parts = key.split(".");
  let v = TRANSLATIONS[lang(hass)];
  let d = TRANSLATIONS.en;
  for (const p of parts) {
    v = v && v[p];
    d = d && d[p];
  }
  return v || d || key;
}

const SUPPORT_SET_POSITION = 4;
const SUPPORT_OPEN_TILT = 16;
const SUPPORT_CLOSE_TILT = 32;
const SUPPORT_SET_TILT_POSITION = 128;
const DEFAULT_COLOR = [200, 204, 210];

// accepts [r, g, b], "#rgb", "#rrggbb" or "rgb(r, g, b)"
function parseColor(c) {
  if (Array.isArray(c) && c.length >= 3) return c.slice(0, 3).map((v) => Math.max(0, Math.min(255, Number(v) || 0)));
  if (typeof c === "string") {
    const s = c.trim();
    let m = s.match(/^#([0-9a-f]{3})$/i);
    if (m) return m[1].split("").map((h) => parseInt(h + h, 16));
    m = s.match(/^#([0-9a-f]{6})$/i);
    if (m) return [0, 2, 4].map((i) => parseInt(m[1].substr(i, 2), 16));
    m = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) return [m[1], m[2], m[3]].map((v) => Math.min(255, Number(v)));
  }
  return DEFAULT_COLOR;
}

// a CSS url("...") for an image address from the config; quotes, backslashes and line breaks are
// percent-encoded so the value always stays inside the CSS string
function cssUrl(url) {
  return `url("${String(url).replace(/["\\\n\r\f]/g, (ch) => encodeURIComponent(ch))}")`;
}

// a div built without the HTML parser: config values only ever reach style properties
function div(className, style) {
  const el = document.createElement("div");
  el.className = className;
  Object.assign(el.style, style);
  return el;
}

function shade(rgb, f) {
  return `rgb(${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",")})`;
}

// config may hold a plain URL, a media-source:// id, or a media selector object
function imageId(v) {
  if (!v) return "";
  if (typeof v === "object") return v.media_content_id || "";
  return String(v);
}

// "33, 66" or [33, 66] -> [33, 66]; positions in % of the glass
function parsePositions(v) {
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,;\s]+/) : typeof v === "number" ? [v] : [];
  return list.map(Number).filter((n) => Number.isFinite(n) && n > 0 && n < 100);
}

// evenly spaced bars: 2 -> [33.3, 66.7]
function evenPositions(count) {
  const n = Math.max(0, Math.min(20, Math.round(Number(count) || 0)));
  return Array.from({ length: n }, (_, i) => ((i + 1) * 100) / (n + 1));
}

function framePositions(config, axis) {
  const custom = parsePositions(config[`frame_${axis}_positions`]);
  if (custom.length) return custom;
  const count = config[`frame_${axis}`];
  return evenPositions(count !== undefined && count !== null && count !== "" ? count : axis === "vertical" ? 2 : 0);
}

function frameColor(c) {
  if (c === undefined || c === null || c === "") return "rgba(255, 255, 255, .18)";
  const rgb = parseColor(c);
  return `rgb(${rgb.join(",")})`;
}

// the frame is drawn by default only without a photo
function showFrame(config) {
  return imageId(config.image) ? !!config.show_frame : config.show_frame !== false;
}

const FABRICS = ["plain", "linen", "ribbed", "zebra", "photo"];

const MEDIA_REFRESH_MS = 60 * 60 * 1000; // signed media URLs expire after 24 h

const BOX = 9; // height of the top box in px
const PAD = 10; // window frame padding in px

const STYLE = `
  ha-card { padding: 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; }
  .head { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .head ha-icon { color: var(--state-cover-active-color, #7e57c2); --mdc-icon-size: 24px; }
  .t { display: flex; flex-direction: column; line-height: 1.25; }
  .n { font-weight: 600; font-size: 15px; color: var(--primary-text-color); }
  .s { font-size: 13px; color: var(--secondary-text-color); }
  .win { position: relative; flex: 0 0 auto; box-sizing: border-box; border-radius: 22px; padding: ${PAD}px;
         background: var(--secondary-background-color, #2a2a2a); user-select: none; -webkit-user-select: none; }
  .glass { position: relative; width: 100%; height: 100%; border-radius: 14px; overflow: hidden;
           background: linear-gradient(180deg, #5a8fd8 0%, #7fb3ef 55%, #b9d9f7 100%); }
  .glass.night { background: linear-gradient(180deg, #14223d 0%, #24385e 60%, #33507a 100%); }
  .glass.photo { background-size: cover; background-position: center; }
  .dim { position: absolute; inset: 0; background: rgba(5, 10, 30, .55); opacity: 0; transition: opacity .6s;
         z-index: 1; pointer-events: none; }
  .glass.night.dimmed .dim { opacity: 1; }
  .frame { position: absolute; inset: 0; pointer-events: none; }
  .frame .bar { position: absolute; }
  .frame .bar.v { top: 0; bottom: 0; }
  .frame .bar.h { left: 0; right: 0; }
  .box { position: absolute; left: 0; right: 0; top: 0; height: ${BOX}px; background: var(--wbc-box, linear-gradient(#9aa0a8, #6d737b)); z-index: 3; }
  .blind { position: absolute; left: 0; right: 0; top: ${BOX}px; overflow: hidden; transition: height .35s ease; z-index: 2; }
  .slat { position: absolute; left: 0; right: 0; border-radius: 1px; transition: height .35s ease, top .35s ease; }
  .rail { position: absolute; left: -1px; right: -1px; height: 5px; background: var(--wbc-rail, linear-gradient(#a7adb5, #70767e)); border-radius: 2px; }
  .cord { position: absolute; top: 0; width: 1px; background: rgba(40, 40, 40, .35); }
  .fabric { position: absolute; left: 0; right: 0; top: 0; box-shadow: 0 1px 3px rgba(0, 0, 0, .25); }
  .fabric::after { content: ""; position: absolute; inset: 0; }
  .fabric.linen::after {
    background: repeating-linear-gradient(0deg, rgba(255, 255, 255, .06) 0 1px, transparent 1px 3px),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .05) 0 1px, transparent 1px 3px); }
  .fabric.ribbed::after { background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .05) 0 2px, rgba(0, 0, 0, .04) 2px 4px); }
  .handle { position: absolute; left: 50%; transform: translate(-50%, -50%); width: 34px; height: 34px; border-radius: 50%;
            background: #fff; box-shadow: 0 2px 6px rgba(0, 0, 0, .35); display: flex; align-items: center; justify-content: center;
            z-index: 5; color: #333; transition: top .35s ease; touch-action: none; cursor: ns-resize; }
  .handle ha-icon { --mdc-icon-size: 20px; pointer-events: none; }
  .ht { left: calc(100% - 30px); }
  .drag .blind, .drag .slat, .drag .handle { transition: none; }
  .badge { position: absolute; right: 16px; top: 16px; z-index: 6; background: rgba(0, 0, 0, .55); color: #fff; font-size: 12px;
           padding: 3px 8px; border-radius: 10px; opacity: 0; transition: opacity .2s; pointer-events: none; }
  .drag .badge { opacity: 1; }
  .unavailable .handle { display: none; }
  .unavailable .glass { filter: grayscale(.8); opacity: .6; }
`;

class WindowBlindCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("window-blind-card-editor");
  }

  static getStubConfig(hass) {
    // prefer a cover with slat tilt (a venetian blind), then any cover
    const covers = Object.keys(hass.states).filter((k) => k.startsWith("cover."));
    const tiltMask = SUPPORT_SET_TILT_POSITION | SUPPORT_OPEN_TILT | SUPPORT_CLOSE_TILT;
    const entity =
      covers.find((k) => (hass.states[k].attributes.supported_features || 0) & tiltMask) || covers[0] || "";
    return { entity, tilt_after_lowering: "keep" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error(t(this._hass, "missing_entity"));
    this._config = { night_dim: true, ...config };
    this._drag = null;
    if (this._built) this._applyConfig();
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    this._checkRestoreTilt();
    if (!this._drag) this._render();
  }

  get hass() {
    return this._hass;
  }

  /* ---------- state helpers ---------- */

  _st() {
    return this._hass && this._hass.states[this._config.entity];
  }

  _pos() {
    const s = this._st();
    if (!s) return 0;
    const p = s.attributes.current_position;
    return p !== undefined && p !== null ? Number(p) : s.state === "open" ? 100 : 0;
  }

  _features() {
    const s = this._st();
    return s ? Number(s.attributes.supported_features) || 0 : 0;
  }

  // the card always works with 100 = slats open; invert_tilt maps the device's own scale
  _tiltFromDevice(v) {
    return this._config.invert_tilt ? 100 - v : v;
  }

  _tiltToDevice(v) {
    return this._config.invert_tilt ? 100 - v : v;
  }

  _tilt() {
    const s = this._st();
    const v = s && s.attributes.current_tilt_position;
    return v !== undefined && v !== null ? this._tiltFromDevice(Number(v)) : 50;
  }

  _hasTiltValue() {
    const s = this._st();
    return !!s && s.attributes.current_tilt_position !== undefined && s.attributes.current_tilt_position !== null;
  }

  _hasPosition() {
    return (this._features() & SUPPORT_SET_POSITION) !== 0;
  }

  _hasTiltPosition() {
    return (this._features() & SUPPORT_SET_TILT_POSITION) !== 0;
  }

  _hasTilt() {
    return (this._features() & (SUPPORT_SET_TILT_POSITION | SUPPORT_OPEN_TILT | SUPPORT_CLOSE_TILT)) !== 0;
  }

  _setTilt(v) {
    const entity_id = this._config.entity;
    if (this._hasTiltPosition()) {
      this._hass.callService("cover", "set_cover_tilt_position", { entity_id, tilt_position: this._tiltToDevice(v) });
    } else {
      this._hass.callService("cover", v >= 50 ? "open_cover_tilt" : "close_cover_tilt", { entity_id });
    }
  }

  // "device" | "keep" | "fixed"; keep_tilt: true is the older spelling of "keep"
  _tiltAfterLowering() {
    const m = this._config.tilt_after_lowering;
    if (m === "keep" || m === "fixed" || m === "device") return m;
    return this._config.keep_tilt ? "keep" : "device";
  }

  _loweredTilt(tilt0) {
    if (this._tiltAfterLowering() === "fixed") {
      const v = Number(this._config.lowered_tilt);
      return Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 50;
    }
    return tilt0 > 0 ? tilt0 : 100;
  }

  _isOverkiz() {
    const h = this._hass;
    if (!h || !h.services || !h.services.overkiz || !h.services.overkiz.set_cover_position_and_tilt) return false;
    const reg = h.entities && h.entities[this._config.entity];
    return !reg || !reg.platform || reg.platform === "overkiz";
  }

  /* ---------- DOM ---------- */

  _build() {
    this._built = true;
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>${STYLE}</style>
      <ha-card>
        <div class="head">
          <ha-icon class="icon" icon="mdi:blinds-horizontal"></ha-icon>
          <div class="t"><span class="n"></span><span class="s"></span></div>
        </div>
        <div class="win">
          <div class="badge"></div>
          <div class="glass">
            <div class="frame"></div>
            <div class="dim"></div>
            <div class="box"></div>
            <div class="blind"></div>
          </div>
          <div class="handle hp"><ha-icon icon="mdi:unfold-more-horizontal"></ha-icon></div>
          <div class="handle ht"><ha-icon class="ht-icon" icon="mdi:angle-acute"></ha-icon></div>
        </div>
      </ha-card>`;

    const $ = (s) => root.querySelector(s);
    this._el = {
      card: $("ha-card"),
      n: $(".n"),
      s: $(".s"),
      win: $(".win"),
      glass: $(".glass"),
      blind: $(".blind"),
      hp: $(".hp"),
      ht: $(".ht"),
      htIcon: $(".ht-icon"),
      badge: $(".badge"),
      frame: $(".frame"),
      icon: $(".icon"),
    };

    $(".head").addEventListener("click", () => {
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId: this._config.entity };
      this.dispatchEvent(ev);
    });

    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        if (!this._drag) this._render();
      }).observe(this._el.win);
    }

    const end = () => this._endDrag();
    [
      [this._el.hp, "position"],
      [this._el.ht, "tilt"],
    ].forEach(([handle, kind]) => {
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        handle.setPointerCapture(e.pointerId);
        this._drag = {
          kind,
          y: e.clientY,
          pos0: this._pos(),
          tilt0: this._tilt(),
          startVal: kind === "tilt" ? this._tilt() : this._pos(),
          val: null,
          off: 0,
          moved: false,
        };
        this._el.card.classList.add("drag");
      });
      handle.addEventListener("pointermove", (e) => {
        if (!this._drag) return;
        if (!this._drag.moved && Math.abs(e.clientY - this._drag.y) <= 4) return;
        this._drag.moved = true;
        this._onMove(e);
      });
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
    });

    this._applyConfig();
  }

  _applyConfig() {
    const c = this._config;
    const w = this._el.win;
    // without an aspect ratio or a fixed height, the window takes the shape of the photo
    const ratio = Number(c.aspect_ratio) > 0 ? Number(c.aspect_ratio) : !c.height && imageId(c.image) ? this._imgRatio : 0;
    if (ratio) {
      const maxH = Number(c.max_height) || 560;
      w.style.aspectRatio = String(ratio);
      w.style.maxHeight = maxH + "px";
      w.style.marginInline = "auto";
      // a tall photo would hit max-height first; narrow the window instead of cropping the photo
      w.style.width = `min(100%, ${Math.round(maxH * ratio)}px)`;
      w.style.height = "";
    } else {
      w.style.aspectRatio = "";
      w.style.maxHeight = "";
      w.style.height = (c.height || 260) + "px";
    }
    const g = this._el.glass;
    g.classList.toggle("photo", !!imageId(c.image));
    g.classList.toggle("dimmed", c.night_dim !== false);
    g.style.backgroundPosition = c.image_position || "";
    this._renderFrame();
    this._curImage = null;
    if (this._hass) this._render();
  }

  // remember the photo's own width / height for cards without aspect_ratio
  _measureImage(url) {
    if (this._measuredUrl === url) return;
    this._measuredUrl = url;
    this._imageRatio(url, (r) => {
      if (this._measuredUrl !== url || r === this._imgRatio) return;
      this._imgRatio = r;
      if (!(Number(this._config.aspect_ratio) > 0) && !this._config.height) this._applyConfig();
    });
  }

  // width / height of an image, loaded once per URL; onLoad runs when it becomes known
  _imageRatio(url, onLoad) {
    this._ratios = this._ratios || {};
    const known = this._ratios[url];
    if (known !== undefined) {
      if (known && onLoad) onLoad(known);
      return known || 0;
    }
    this._ratios[url] = 0;
    const im = new Image();
    im.onload = () => {
      if (!im.naturalWidth || !im.naturalHeight) return;
      const r = Math.round((im.naturalWidth / im.naturalHeight) * 1000) / 1000;
      this._ratios[url] = r;
      if (onLoad) onLoad(r);
      else if (!this._drag) this._render();
    };
    im.src = url;
    return 0;
  }

  _renderFrame() {
    const c = this._config;
    if (!showFrame(c)) {
      this._el.frame.replaceChildren();
      return;
    }
    const w = Math.max(1, Math.min(20, Number(c.frame_width) || 2));
    const color = frameColor(c.frame_color);
    this._el.frame.replaceChildren(
      ...framePositions(c, "vertical").map((p) =>
        div("bar v", { left: `calc(${p}% - ${w / 2}px)`, width: `${w}px`, background: color })
      ),
      ...framePositions(c, "horizontal").map((p) =>
        div("bar h", { top: `calc(${p}% - ${w / 2}px)`, height: `${w}px`, background: color })
      )
    );
  }

  // "venetian" or "roller"; automatic: covers without any slat tilt are roller blinds
  _blindType() {
    const t = this._config.blind_type;
    if (t === "venetian" || t === "roller") return t;
    return this._st() && !this._hasTilt() ? "roller" : "venetian";
  }

  /* ---------- interaction ---------- */

  _onMove(e) {
    const r = this._el.glass.getBoundingClientRect();
    if (this._drag.kind === "position") {
      const frac = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      this._drag.val = Math.round(100 - frac * 100);
    } else {
      const dy = e.clientY - this._drag.y;
      this._drag.off = dy;
      this._drag.val = Math.round(Math.min(100, Math.max(0, this._drag.startVal - (dy / r.height) * 200)));
    }
    this._render(this._drag.val);
  }

  _endDrag() {
    const d = this._drag;
    if (!d) return;
    this._el.card.classList.remove("drag");
    this._drag = null;
    if (d.val !== null && d.val !== d.startVal) {
      const entity_id = this._config.entity;
      if (d.kind === "tilt") {
        if (this._hasTiltPosition()) this._setTilt(d.val);
        else this._hass.callService("cover", d.val > d.startVal ? "open_cover_tilt" : "close_cover_tilt", { entity_id });
      } else if (!this._hasPosition()) {
        // open / close only covers: the drag direction decides
        this._hass.callService("cover", d.val > d.pos0 ? "open_cover" : "close_cover", { entity_id });
      } else {
        const lowering = d.val < d.pos0;
        const keepTilt =
          this._tiltAfterLowering() !== "device" && lowering && this._blindType() !== "roller" && this._hasTilt();
        const tilt = this._loweredTilt(d.tilt0);
        if (keepTilt && this._isOverkiz()) {
          this._hass.callService("overkiz", "set_cover_position_and_tilt", {
            entity_id,
            position: d.val,
            tilt_position: this._tiltToDevice(tilt),
          });
        } else {
          this._hass.callService("cover", "set_cover_position", { entity_id, position: d.val });
          if (keepTilt) {
            // generic fallback: restore the tilt once the cover has stopped
            this._restore = { target: d.val, tilt, until: Date.now() + 180000, seenMoving: false };
          }
        }
      }
    }
    this._render();
  }

  _checkRestoreTilt() {
    const r = this._restore;
    if (!r) return;
    const st = this._st();
    if (!st || Date.now() > r.until) {
      this._restore = null;
      return;
    }
    if (st.state === "opening" || st.state === "closing") {
      r.seenMoving = true;
      return;
    }
    if (Math.abs(this._pos() - r.target) <= 2 && (r.seenMoving || Date.now() > r.until - 170000)) {
      this._restore = null;
      if (!this._hasTiltValue() || Math.abs(this._tilt() - r.tilt) > 2) this._setTilt(r.tilt);
    }
  }

  /* ---------- images ---------- */

  // returns a usable URL; media-source ids (e.g. uploaded images) are resolved in the background
  _imageUrl(id) {
    if (!id) return "";
    if (!id.startsWith("media-source://")) return id;
    this._media = this._media || {};
    const m = this._media[id];
    const now = Date.now();
    if (!m || (!m.pending && now - m.at > MEDIA_REFRESH_MS)) {
      const entry = { url: m ? m.url : "", at: now, pending: true };
      this._media[id] = entry;
      this._hass
        .callWS({ type: "media_source/resolve_media", media_content_id: id })
        .then((r) => {
          entry.url = r.url;
        })
        .catch((e) => console.warn("window-blind-card: cannot load image", id, e))
        .finally(() => {
          entry.pending = false;
          entry.at = Date.now();
          if (!this._drag) this._render();
        });
    }
    return this._media[id].url;
  }

  /* ---------- rendering ---------- */

  _render(preview) {
    if (!this._el || !this._hass) return;
    const c = this._config;
    const st = this._st();
    const roller = this._blindType() === "roller";
    const zebra = roller && c.fabric === "zebra";
    const hasTilt = (!roller || zebra) && this._hasTilt();
    let pos = this._pos();
    let tilt = this._tilt();
    if (preview !== undefined && this._drag) {
      if (this._drag.kind === "tilt") tilt = preview;
      else pos = preview;
    }

    this._el.card.classList.toggle("unavailable", !st || st.state === "unavailable");

    // header
    this._el.n.textContent = c.name || (st ? st.attributes.friendly_name || c.entity : c.entity);
    const stateTxt = st
      ? this._hass.formatEntityState
        ? this._hass.formatEntityState(st)
        : st.state
      : t(this._hass, "unavailable");
    const hasPos = this._hasPosition() || (st && st.attributes.current_position !== undefined);
    const tiltPct = hasTilt && this._hasTiltValue();
    this._el.s.textContent =
      stateTxt +
      (hasPos ? ` · ${t(this._hass, "height")} ${pos} %` : "") +
      (tiltPct
        ? zebra
          ? ` · ${t(this._hass, "shading")} ${100 - tilt} %`
          : ` · ${t(this._hass, "slats")} ${tilt} %`
        : "");
    const kind = this._drag ? this._drag.kind : "position";
    const d = this._drag;
    const dir = d && d.val !== null ? t(this._hass, d.val > d.startVal ? "open" : "close") : "";
    if (kind === "tilt") {
      const label = t(this._hass, zebra ? "badge_shading" : "badge_slats");
      this._el.badge.textContent = this._hasTiltPosition()
        ? `${label} ${zebra ? 100 - tilt : tilt} %`
        : `${label}: ${dir}`;
    } else {
      this._el.badge.textContent = this._hasPosition()
        ? `${t(this._hass, "badge_height")} ${pos} %`
        : `${t(this._hass, "badge_height")}: ${dir}`;
    }

    // day / night
    const sun = this._hass.states["sun.sun"];
    const night = !!sun && sun.state === "below_horizon";
    this._el.glass.classList.toggle("night", night);
    const img = this._imageUrl(imageId(night && c.image_night ? c.image_night : c.image));
    if (img !== this._curImage) {
      this._curImage = img;
      this._el.glass.style.backgroundImage = img ? cssUrl(img) : "";
      if (img) this._measureImage(img);
    }
    // a dedicated night photo needs no artificial dimming
    this._el.glass.classList.toggle("dimmed", c.night_dim !== false && !(night && c.image_night));

    const icon = roller ? "mdi:roller-shade" : "mdi:blinds-horizontal";
    if (this._el.icon.icon !== icon) {
      this._el.icon.icon = icon;
      this._el.icon.setAttribute("icon", icon);
    }

    // blind
    const gh = this._el.glass.clientHeight || 200;
    const avail = gh - BOX;
    const covered = Math.round((avail * (100 - pos)) / 100);
    this._el.blind.style.height = covered + "px";

    // distance between slats; wider spacing means fewer, deeper slats that need more room to close
    const pitch = Math.max(6, Math.min(60, Number(c.slat_spacing) || 13));
    const closedness = (100 - tilt) / 100;
    const th = Math.max(1, Math.round(1 + closedness * (pitch - 1)));
    const rgb = parseColor(c.color);
    const shadow = `0 1px ${closedness > 0.5 ? 2 : 1}px rgba(0,0,0,${(0.08 + closedness * 0.2).toFixed(2)})`;
    const opacity = (0.7 + closedness * 0.3).toFixed(2);
    const bg = `linear-gradient(${shade(rgb, 1 - closedness * 0.2)},${shade(rgb, 0.75 - closedness * 0.2)})`;
    this._el.glass.style.setProperty("--wbc-box", `linear-gradient(${shade(rgb, 0.77)},${shade(rgb, 0.55)})`);
    this._el.glass.style.setProperty("--wbc-rail", `linear-gradient(${shade(rgb, 0.84)},${shade(rgb, 0.57)})`);

    const parts = [];
    if (roller) {
      const fabric = FABRICS.includes(c.fabric) ? c.fabric : "plain";
      // shading a day & night blind slides each solid band down over the sheer band below it
      const shading = hasTilt ? (100 - tilt) / 100 : 0;
      const solid = (14 + 10 * shading).toFixed(1);
      // one piece of fabric, slightly lighter towards the bottom; day & night blinds alternate solid and sheer bands
      const fabricImg = fabric === "photo" ? this._imageUrl(imageId(c.fabric_image)) : "";
      // a fabric photo hangs from the bottom rail, so it moves with the blind. Either it covers the whole
      // length of the blind once (a printed blind) or, as a pattern, repeats upwards
      let photoBg = "";
      if (fabricImg) {
        const u = cssUrl(fabricImg);
        if (c.fabric_image_repeat) {
          photoBg = `${u} center bottom / 100% auto repeat-y`;
        } else {
          const W = this._el.glass.clientWidth || 300;
          const r = this._imageRatio(fabricImg);
          const size = !r ? `100% ${avail}px` : r > W / avail ? `${Math.round(avail * r)}px ${avail}px` : `${W}px ${Math.round(W / r)}px`;
          photoBg = `${u} center bottom / ${size} no-repeat`;
        }
      }
      const fill = photoBg
        ? `${photoBg}, ${shade(rgb, 1)}`
        : fabric === "zebra"
          ? `repeating-linear-gradient(180deg, ${shade(rgb, 0.97)} 0 ${solid}px, rgba(${rgb.join(",")}, .35) ${solid}px 24px)`
          : `linear-gradient(${shade(rgb, 0.92)},${shade(rgb, 1)})`;
      // 100 = blackout, lower values let the window show through
      const op = Number(c.fabric_opacity);
      const opacity = Number.isFinite(op) ? Math.max(10, Math.min(100, op)) / 100 : 1;
      parts.push(div(`fabric ${fabric}`, { height: `${covered}px`, background: fill, opacity: String(opacity) }));
    } else {
      ["20%", "50%", "80%"].forEach((l) => parts.push(div("cord", { left: l, height: `${covered}px` })));
      const n = Math.ceil(covered / pitch);
      for (let i = 0; i < n; i++) {
        // each slat hangs on its upper edge; closing grows it downwards over the gap below
        parts.push(div("slat", { top: `${i * pitch}px`, height: `${th}px`, background: bg, boxShadow: shadow, opacity }));
      }
    }
    if (covered > 4) parts.push(div("rail", { top: `${covered - 5}px` }));
    this._el.blind.replaceChildren(...parts);

    // handles
    const hy = PAD + BOX + Math.max(covered, 0);
    this._el.hp.style.top = Math.min(hy, PAD + gh - 18) + "px";
    const off = this._drag && this._drag.kind === "tilt" ? this._drag.off : 0;
    this._el.ht.style.top = PAD + gh / 2 + Math.max(-gh / 2 + 18, Math.min(gh / 2 - 18, off)) + "px";
    this._el.ht.style.display = hasTilt ? "" : "none";
    // a day & night blind shades with plain up/down arrows, slats tilt with the angle icon
    const htIcon = zebra ? "mdi:arrow-up-down" : "mdi:angle-acute";
    if (this._el.htIcon.icon !== htIcon) {
      this._el.htIcon.icon = htIcon;
      this._el.htIcon.setAttribute("icon", htIcon);
    }
  }
}

/* ---------- visual editor ---------- */

const MEDIA_SELECTOR = { media: { accept: ["image/*"], image_upload: true, hide_content_type: true } };
const IMAGE_KEYS = ["image", "image_night"];
const ALL_IMAGE_KEYS = [...IMAGE_KEYS, "fabric_image"];

// Home Assistant's own upload field with its image cropper (the one used for profile pictures).
// It is loaded lazily by the frontend, so we wake it up by rendering a media selector off-screen.
let pictureUploadPromise;
function loadPictureUpload(hass) {
  if (customElements.get("ha-picture-upload")) return Promise.resolve(true);
  if (!pictureUploadPromise) {
    pictureUploadPromise = new Promise((resolve) => {
      const probe = document.createElement("ha-form");
      probe.style.cssText = "position:fixed;left:-10000px;top:0;width:300px;visibility:hidden";
      probe.hass = hass;
      probe.schema = [{ name: "x", selector: MEDIA_SELECTOR }];
      probe.data = {};
      document.body.appendChild(probe);
      const done = (ok) => {
        probe.remove();
        resolve(ok);
      };
      customElements.whenDefined("ha-picture-upload").then(() => done(true));
      setTimeout(() => done(!!customElements.get("ha-picture-upload")), 5000);
    });
  }
  return pictureUploadPromise;
}

function flatNames(schema) {
  return schema.flatMap((s) => (s.schema ? flatNames(s.schema) : s.name ? [s.name] : []));
}

class WindowBlindCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _mode() {
    const m = this._config.tilt_after_lowering;
    if (m) return m;
    return this._config.keep_tilt ? "keep" : "device";
  }

  _entityHasTilt() {
    const st = this._hass && this._hass.states[this._config.entity];
    const f = st ? Number(st.attributes.supported_features) || 0 : 0;
    return (f & (SUPPORT_SET_TILT_POSITION | SUPPORT_OPEN_TILT | SUPPORT_CLOSE_TILT)) !== 0;
  }

  _isRoller() {
    const t = this._config.blind_type;
    if (t === "roller" || t === "venetian") return t === "roller";
    const st = this._hass && this._hass.states[this._config.entity];
    return !!st && !this._entityHasTilt();
  }

  _topSchema() {
    return [
      { name: "entity", required: true, selector: { entity: { domain: "cover" } } },
      { name: "name", selector: { text: {} } },
    ];
  }

  _restSchema() {
    const roller = this._isRoller();
    return [
      // only meaningful without a night photo
      ...(imageId(this._config.image_night) ? [] : [{ name: "night_dim", selector: { boolean: {} } }]),
      { name: "aspect_ratio", selector: { number: { min: 0.2, max: 3, step: 0.01, mode: "box" } } },
      {
        name: "blind_type",
        selector: {
          select: {
            mode: "dropdown",
            options: ["auto", "venetian", "roller"].map((value) => ({
              value,
              label: t(this._hass, `editor.blind_type_${value}`),
            })),
          },
        },
      },
      ...(roller
        ? [
            {
              name: "fabric",
              selector: {
                select: {
                  mode: "dropdown",
                  options: FABRICS.map((value) => ({ value, label: t(this._hass, `editor.fabric_${value}`) })),
                },
              },
            },
            { name: "color_roller", selector: { color_rgb: {} } },
            {
              name: "fabric_opacity",
              selector: { number: { min: 20, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } },
            },
            ...(this._config.fabric === "zebra" && this._entityHasTilt()
              ? [{ name: "invert_tilt", selector: { boolean: {} } }]
              : []),
          ]
        : [
            {
              name: "tilt_after_lowering",
              selector: {
                select: {
                  mode: "dropdown",
                  options: ["device", "keep", "fixed"].map((value) => ({
                    value,
                    label: t(this._hass, `editor.tilt_after_lowering_${value}`),
                  })),
                },
              },
            },
            ...(this._mode() === "fixed"
              ? [{ name: "lowered_tilt", selector: { number: { min: 0, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } } }]
              : []),
            { name: "color", selector: { color_rgb: {} } },
            {
              name: "slat_spacing",
              selector: { number: { min: 6, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" } },
            },
            { name: "invert_tilt", selector: { boolean: {} } },
          ]),
    ];
  }

  // frame and advanced options, below the fabric photo
  _restSchema2() {
    const frame = showFrame(this._config);
    return [
      ...(this._isRoller() && this._config.fabric === "photo"
        ? [{ name: "fabric_image_repeat", selector: { boolean: {} } }]
        : []),
      { name: "show_frame", selector: { boolean: {} } },
      ...(frame
        ? [
            {
              type: "grid",
              name: "",
              schema: [
                { name: "frame_vertical", selector: { number: { min: 0, max: 10, step: 1, mode: "box" } } },
                { name: "frame_horizontal", selector: { number: { min: 0, max: 10, step: 1, mode: "box" } } },
                { name: "frame_width", selector: { number: { min: 1, max: 20, step: 1, mode: "box", unit_of_measurement: "px" } } },
              ],
            },
            { name: "frame_color", selector: { color_rgb: {} } },
          ]
        : []),
      {
        type: "expandable",
        name: "advanced",
        title: t(this._hass, "editor.advanced"),
        flatten: true,
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              { name: "height", selector: { number: { min: 100, max: 1000, step: 10, mode: "box", unit_of_measurement: "px" } } },
              { name: "max_height", selector: { number: { min: 100, max: 2000, step: 10, mode: "box", unit_of_measurement: "px" } } },
            ],
          },
          ...(frame
            ? [
                { name: "frame_vertical_positions", selector: { text: {} } },
                { name: "frame_horizontal_positions", selector: { text: {} } },
              ]
            : []),
        ],
      },
    ];
  }

  // schema used for one image when the cropper is not available
  _mediaSchema(key) {
    return [{ name: key, selector: MEDIA_SELECTOR }];
  }

  _urlSchema(key) {
    return [{ name: key, selector: { text: {} } }];
  }

  _formData() {
    const data = {
      night_dim: true,
      blind_type: "auto",
      fabric: "plain",
      fabric_opacity: 100,
      slat_spacing: 13,
      frame_vertical: 2,
      frame_horizontal: 0,
      frame_width: 2,
      ...this._config,
      tilt_after_lowering: this._mode(),
      show_frame: showFrame(this._config),
    };
    delete data.keep_tilt;
    if (data.color !== undefined && !Array.isArray(data.color)) data.color = parseColor(data.color);
    // the roller blind uses the same color option under its own label
    if (data.color !== undefined) data.color_roller = data.color;
    if (data.frame_color !== undefined && !Array.isArray(data.frame_color)) data.frame_color = parseColor(data.frame_color);
    ["frame_vertical_positions", "frame_horizontal_positions"].forEach((k) => {
      if (Array.isArray(data[k])) data[k] = data[k].join(", ");
    });
    return data;
  }

  _makeForm(schemaFn, mapData) {
    const form = document.createElement("ha-form");
    form.computeLabel = (s) => t(this._hass, `editor.${s.name}`);
    form._schemaFn = schemaFn;
    form._mapData = mapData || ((d) => d);
    form.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      const v = ev.detail.value || {};
      const patch = {};
      flatNames(form.schema).forEach((k) => (patch[k] = v[k]));
      this._apply(patch);
    });
    return form;
  }

  _apply(patch) {
    if ("color_roller" in patch) {
      patch = { ...patch, color: patch.color_roller };
      delete patch.color_roller;
    }
    const config = { ...this._config, ...patch };
    // store images as a plain string (URL or media-source id) to keep YAML simple
    ALL_IMAGE_KEYS.forEach((k) => {
      if (config[k] && typeof config[k] === "object") config[k] = imageId(config[k]);
    });
    Object.keys(config).forEach((k) => {
      if (config[k] === "" || config[k] === undefined || config[k] === null) delete config[k];
    });
    // the editor writes the newer option; drop the old one
    if (config.tilt_after_lowering) delete config.keep_tilt;
    if (config.tilt_after_lowering === "fixed" && config.lowered_tilt === undefined) config.lowered_tilt = 50;
    if (config.tilt_after_lowering !== "fixed") delete config.lowered_tilt;
    // keep the YAML short: leave out values that equal the defaults
    if (config.night_dim === true) delete config.night_dim;
    if (config.tilt_after_lowering === "device") delete config.tilt_after_lowering;
    if (config.blind_type === "auto") delete config.blind_type;
    if (config.fabric === "plain") delete config.fabric;
    if (config.fabric_opacity === 100) delete config.fabric_opacity;
    if (config.slat_spacing === 13) delete config.slat_spacing;
    if (config.fabric_image_repeat === false) delete config.fabric_image_repeat;
    if (config.frame_vertical === 2) delete config.frame_vertical;
    if (config.frame_horizontal === 0) delete config.frame_horizontal;
    if (config.frame_width === 2) delete config.frame_width;
    // show_frame defaults to on without a photo and off with one
    if (config.show_frame === !imageId(config.image)) delete config.show_frame;
    ["frame_vertical_positions", "frame_horizontal_positions"].forEach((k) => {
      if (typeof config[k] === "string" && !parsePositions(config[k]).length) delete config[k];
    });
    this._config = config;
    this._refresh();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  _build() {
    this._built = true;
    const style = document.createElement("style");
    style.textContent = `
      .wbc-img { margin: 16px 0 8px; }
      .wbc-img .wbc-label { font-weight: 500; margin-bottom: 8px; color: var(--primary-text-color); }
      .wbc-img .wbc-hint { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 8px; }
      .wbc-img ha-picture-upload { display: block; margin-bottom: 8px; }
    `;
    this.appendChild(style);
    this._forms = [];
    this._top = this._makeForm(() => this._topSchema());
    this.appendChild(this._top);
    this._forms.push(this._top);
    this._imgWrap = document.createElement("div");
    this.appendChild(this._imgWrap);
    this._rest = this._makeForm(() => this._restSchema());
    this.appendChild(this._rest);
    this._forms.push(this._rest);
    this._fabricWrap = document.createElement("div");
    this.appendChild(this._fabricWrap);
    this._rest2 = this._makeForm(() => this._restSchema2());
    this.appendChild(this._rest2);
    this._forms.push(this._rest2);
    this._renderImages(false);
    loadPictureUpload(this._hass).then((ok) => {
      if (ok) this._renderImages(true);
    });
  }

  _renderImages(withCropper) {
    this._cropper = withCropper;
    this._imgWrap.replaceChildren();
    this._fabricWrap.replaceChildren();
    this._forms = this._forms.filter((f) => f === this._top || f === this._rest || f === this._rest2);
    this._uploads = {};
    ALL_IMAGE_KEYS.forEach((key) => {
      const box = document.createElement("div");
      box.className = "wbc-img";
      if (withCropper) {
        const label = document.createElement("div");
        label.className = "wbc-label";
        label.textContent = t(this._hass, `editor.${key}`);
        const hint = document.createElement("div");
        hint.className = "wbc-hint";
        hint.textContent = t(this._hass, key === "fabric_image" ? "editor.fabric_hint" : "editor.crop_hint");
        const up = document.createElement("ha-picture-upload");
        up.crop = true;
        up.original = true;
        up.addEventListener("change", (ev) => {
          ev.stopPropagation();
          this._apply({ [key]: up.value || undefined });
        });
        this._uploads[key] = up;
        const url = this._makeForm(() => this._urlSchema(key));
        url.computeLabel = () => t(this._hass, "editor.image_url");
        this._forms.push(url);
        box.append(label, hint, up, url);
      } else {
        const media = this._makeForm(() => this._mediaSchema(key), (d) => ({
          ...d,
          [key]: typeof d[key] === "string" ? { media_content_id: d[key] } : d[key],
        }));
        this._forms.push(media);
        box.append(media);
      }
      (key === "fabric_image" ? this._fabricWrap : this._imgWrap).appendChild(box);
    });
    this._refresh();
  }

  _refresh() {
    if (!this._built) return;
    const data = this._formData();
    this._forms.forEach((f) => {
      f.hass = this._hass;
      f.schema = f._schemaFn();
      f.data = f._mapData(data);
    });
    this._fabricWrap.style.display = this._isRoller() && this._config.fabric === "photo" ? "" : "none";
    const ratio = Number(this._config.aspect_ratio);
    Object.entries(this._uploads || {}).forEach(([key, up]) => {
      up.hass = this._hass;
      // the fabric photo is cropped freely, window photos to the window's shape
      const r = key === "fabric_image" ? NaN : ratio > 0 ? ratio : NaN;
      up.cropOptions = { round: false, type: "image/jpeg", quality: 0.9, aspectRatio: r };
      const v = imageId(this._config[key]);
      // the upload field can only preview real URLs, not media-source ids
      const preview = v && !v.startsWith("media-source://") ? v : undefined;
      if (up.value !== preview) up.value = preview;
    });
  }

  _update() {
    if (!this._hass || !this._config) return;
    if (!this._built) this._build();
    this._refresh();
  }
}

if (!customElements.get("window-blind-card")) customElements.define("window-blind-card", WindowBlindCard);
if (!customElements.get("window-blind-card-editor")) customElements.define("window-blind-card-editor", WindowBlindCardEditor);
// the card was called venetian-blind-card before 1.5.0; keep existing dashboards working
if (!customElements.get("venetian-blind-card")) customElements.define("venetian-blind-card", class extends WindowBlindCard {});

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "window-blind-card")) {
  window.customCards.push({
    type: "window-blind-card",
    name: "Window Blind Card",
    description: t(null, "description"),
    preview: true,
    documentationURL: "https://github.com/michaljarosik/ha-window-blind-card",
  });
}

console.info(`%c WINDOW-BLIND-CARD %c v${CARD_VERSION} `, "color:#fff;background:#7e57c2;font-weight:700", "color:#7e57c2");
