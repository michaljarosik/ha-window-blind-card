/*
 * Venetian Blind Card – graphical Lovelace card for venetian blinds
 * https://github.com/michaljarosik/ha-venetian-blind-card
 * MIT License
 */

const CARD_VERSION = "1.4.0";

const TRANSLATIONS = {
  en: {
    height: "height",
    slats: "slats",
    badge_height: "Height",
    badge_slats: "Slats",
    open: "Open",
    close: "Close",
    unavailable: "unavailable",
    missing_entity: "Please define an entity",
    description: "Graphical control of venetian blinds with position and slat tilt",
    editor: {
      entity: "Entity",
      name: "Name",
      image: "Background image",
      image_night: "Night image",
      image_url: "…or image URL",
      crop_hint: "After choosing a photo you can crop it to the window glass.",
      image_position: "Image position (CSS)",
      aspect_ratio: "Aspect ratio (width / height)",
      height: "Height in px (without aspect ratio)",
      tilt_after_lowering: "Slats after lowering",
      tilt_after_lowering_device: "As the motor sets them",
      tilt_after_lowering_keep: "Keep the previous angle",
      tilt_after_lowering_fixed: "Fixed angle",
      lowered_tilt: "Slat angle after lowering (100 % = open)",
      night_dim: "Dim the day photo after sunset",
      show_frame: "Show window frame lines",
      invert_tilt: "Invert slat direction (0 % = open)",
      color: "Blind color",
    },
  },
  sk: {
    height: "výška",
    slats: "lamely",
    badge_height: "Výška",
    badge_slats: "Lamely",
    open: "Otvoriť",
    close: "Zavrieť",
    unavailable: "nedostupné",
    missing_entity: "Zadaj entitu",
    description: "Grafické ovládanie žalúzií s výškou a náklonom lamiel",
    editor: {
      entity: "Entita",
      name: "Názov",
      image: "Obrázok pozadia",
      image_night: "Nočný obrázok",
      image_url: "…alebo adresa obrázka",
      crop_hint: "Po výbere fotky ju môžeš orezať len na sklo okna.",
      image_position: "Pozícia obrázka (CSS)",
      aspect_ratio: "Pomer strán (šírka / výška)",
      height: "Výška v px (bez pomeru strán)",
      tilt_after_lowering: "Lamely po stiahnutí",
      tilt_after_lowering_device: "Podľa motora",
      tilt_after_lowering_keep: "Ponechať predchádzajúci uhol",
      tilt_after_lowering_fixed: "Pevný uhol",
      lowered_tilt: "Uhol lamiel po stiahnutí (100 % = otvorené)",
      night_dim: "Stmaviť dennú fotku po západe slnka",
      show_frame: "Zobraziť priečky okna",
      invert_tilt: "Otočiť smer lamiel (0 % = otvorené)",
      color: "Farba žalúzií",
    },
  },
  cs: {
    height: "výška",
    slats: "lamely",
    badge_height: "Výška",
    badge_slats: "Lamely",
    open: "Otevřít",
    close: "Zavřít",
    unavailable: "nedostupné",
    missing_entity: "Zadejte entitu",
    description: "Grafické ovládání žaluzií s výškou a náklonem lamel",
    editor: {
      entity: "Entita",
      name: "Název",
      image: "Obrázek pozadí",
      image_night: "Noční obrázek",
      image_url: "…nebo adresa obrázku",
      crop_hint: "Po výběru fotky ji můžete oříznout jen na sklo okna.",
      image_position: "Pozice obrázku (CSS)",
      aspect_ratio: "Poměr stran (šířka / výška)",
      height: "Výška v px (bez poměru stran)",
      tilt_after_lowering: "Lamely po stažení",
      tilt_after_lowering_device: "Podle motoru",
      tilt_after_lowering_keep: "Ponechat předchozí úhel",
      tilt_after_lowering_fixed: "Pevný úhel",
      lowered_tilt: "Úhel lamel po stažení (100 % = otevřené)",
      night_dim: "Ztmavit denní fotku po západu slunce",
      show_frame: "Zobrazit příčky okna",
      invert_tilt: "Otočit směr lamel (0 % = otevřené)",
      color: "Barva žaluzií",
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

function shade(rgb, f) {
  return `rgb(${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",")})`;
}

// config may hold a plain URL, a media-source:// id, or a media selector object
function imageId(v) {
  if (!v) return "";
  if (typeof v === "object") return v.media_content_id || "";
  return String(v);
}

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
  .mull { position: absolute; top: 0; bottom: 0; width: 2px; background: rgba(255, 255, 255, .18); }
  .box { position: absolute; left: 0; right: 0; top: 0; height: ${BOX}px; background: var(--vbc-box, linear-gradient(#9aa0a8, #6d737b)); z-index: 3; }
  .blind { position: absolute; left: 0; right: 0; top: ${BOX}px; overflow: hidden; transition: height .35s ease; z-index: 2; }
  .slat { position: absolute; left: 0; right: 0; border-radius: 1px; transition: height .35s ease, top .35s ease; }
  .rail { position: absolute; left: -1px; right: -1px; height: 5px; background: var(--vbc-rail, linear-gradient(#a7adb5, #70767e)); border-radius: 2px; }
  .cord { position: absolute; top: 0; width: 1px; background: rgba(40, 40, 40, .35); }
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

class VenetianBlindCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("venetian-blind-card-editor");
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass.states).find((k) => k.startsWith("cover.")) || "";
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
          <ha-icon icon="mdi:blinds-horizontal"></ha-icon>
          <div class="t"><span class="n"></span><span class="s"></span></div>
        </div>
        <div class="win">
          <div class="badge"></div>
          <div class="glass">
            <div class="mull" style="left:33%"></div>
            <div class="mull" style="left:66%"></div>
            <div class="dim"></div>
            <div class="box"></div>
            <div class="blind"></div>
          </div>
          <div class="handle hp"><ha-icon icon="mdi:unfold-more-horizontal"></ha-icon></div>
          <div class="handle ht"><ha-icon icon="mdi:angle-acute"></ha-icon></div>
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
      badge: $(".badge"),
      mulls: root.querySelectorAll(".mull"),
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
    if (c.aspect_ratio) {
      w.style.aspectRatio = String(c.aspect_ratio);
      w.style.maxHeight = (c.max_height || 560) + "px";
      w.style.marginInline = "auto";
      w.style.width = "100%";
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
    const showFrame = imageId(c.image) ? !!c.show_frame : c.show_frame !== false;
    this._el.mulls.forEach((m) => (m.style.display = showFrame ? "" : "none"));
    this._curImage = null;
    if (this._hass) this._render();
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
        const keepTilt = this._tiltAfterLowering() !== "device" && lowering && this._hasTilt();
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
        .catch((e) => console.warn("venetian-blind-card: cannot load image", id, e))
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
    const hasTilt = this._hasTilt();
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
      (tiltPct ? ` · ${t(this._hass, "slats")} ${tilt} %` : "");
    const kind = this._drag ? this._drag.kind : "position";
    const d = this._drag;
    const dir = d && d.val !== null ? t(this._hass, d.val > d.startVal ? "open" : "close") : "";
    if (kind === "tilt") {
      this._el.badge.textContent = this._hasTiltPosition()
        ? `${t(this._hass, "badge_slats")} ${tilt} %`
        : `${t(this._hass, "badge_slats")}: ${dir}`;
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
      this._el.glass.style.backgroundImage = img ? `url("${img}")` : "";
    }
    // a dedicated night photo needs no artificial dimming
    this._el.glass.classList.toggle("dimmed", c.night_dim !== false && !(night && c.image_night));

    // blind
    const gh = this._el.glass.clientHeight || 200;
    const avail = gh - BOX;
    const covered = Math.round((avail * (100 - pos)) / 100);
    this._el.blind.style.height = covered + "px";

    const pitch = 13;
    const closedness = (100 - tilt) / 100;
    const th = Math.max(1, Math.round(1 + closedness * 12));
    const rgb = parseColor(c.color);
    const shadow = `0 1px ${closedness > 0.5 ? 2 : 1}px rgba(0,0,0,${(0.08 + closedness * 0.2).toFixed(2)})`;
    const opacity = (0.7 + closedness * 0.3).toFixed(2);
    const bg = `linear-gradient(${shade(rgb, 1 - closedness * 0.2)},${shade(rgb, 0.75 - closedness * 0.2)})`;
    this._el.glass.style.setProperty("--vbc-box", `linear-gradient(${shade(rgb, 0.77)},${shade(rgb, 0.55)})`);
    this._el.glass.style.setProperty("--vbc-rail", `linear-gradient(${shade(rgb, 0.84)},${shade(rgb, 0.57)})`);

    let html = ["20%", "50%", "80%"]
      .map((l) => `<div class="cord" style="left:${l};height:${covered}px"></div>`)
      .join("");
    const n = Math.ceil(covered / pitch);
    for (let i = 0; i < n; i++) {
      const top = i * pitch + (pitch - th) / 2;
      html += `<div class="slat" style="top:${top}px;height:${th}px;background:${bg};box-shadow:${shadow};opacity:${opacity}"></div>`;
    }
    if (covered > 4) html += `<div class="rail" style="top:${covered - 5}px"></div>`;
    this._el.blind.innerHTML = html;

    // handles
    const hy = PAD + BOX + Math.max(covered, 0);
    this._el.hp.style.top = Math.min(hy, PAD + gh - 18) + "px";
    const off = this._drag && this._drag.kind === "tilt" ? this._drag.off : 0;
    this._el.ht.style.top = PAD + gh / 2 + Math.max(-gh / 2 + 18, Math.min(gh / 2 - 18, off)) + "px";
    this._el.ht.style.display = hasTilt ? "" : "none";
  }
}

/* ---------- visual editor ---------- */

const MEDIA_SELECTOR = { media: { accept: ["image/*"], image_upload: true, hide_content_type: true } };
const IMAGE_KEYS = ["image", "image_night"];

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

class VenetianBlindCardEditor extends HTMLElement {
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

  _topSchema() {
    return [
      { name: "entity", required: true, selector: { entity: { domain: "cover" } } },
      { name: "name", selector: { text: {} } },
    ];
  }

  _restSchema() {
    return [
      // only meaningful without a night photo
      ...(imageId(this._config.image_night) ? [] : [{ name: "night_dim", selector: { boolean: {} } }]),
      {
        type: "grid",
        name: "",
        schema: [
          { name: "aspect_ratio", selector: { number: { min: 0.2, max: 3, step: 0.01, mode: "box" } } },
          { name: "height", selector: { number: { min: 100, max: 1000, step: 10, mode: "box", unit_of_measurement: "px" } } },
        ],
      },
      { name: "image_position", selector: { text: {} } },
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
      { name: "show_frame", selector: { boolean: {} } },
      { name: "color", selector: { color_rgb: {} } },
      { name: "invert_tilt", selector: { boolean: {} } },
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
    const data = { night_dim: true, ...this._config, tilt_after_lowering: this._mode() };
    delete data.keep_tilt;
    if (data.color !== undefined && !Array.isArray(data.color)) data.color = parseColor(data.color);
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
    const config = { ...this._config, ...patch };
    // store images as a plain string (URL or media-source id) to keep YAML simple
    IMAGE_KEYS.forEach((k) => {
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
    this._config = config;
    this._refresh();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  _build() {
    this._built = true;
    const style = document.createElement("style");
    style.textContent = `
      .vbc-img { margin: 16px 0 8px; }
      .vbc-img .vbc-label { font-weight: 500; margin-bottom: 8px; color: var(--primary-text-color); }
      .vbc-img .vbc-hint { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 8px; }
      .vbc-img ha-picture-upload { display: block; margin-bottom: 8px; }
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
    this._renderImages(false);
    loadPictureUpload(this._hass).then((ok) => {
      if (ok) this._renderImages(true);
    });
  }

  _renderImages(withCropper) {
    this._cropper = withCropper;
    this._imgWrap.innerHTML = "";
    this._forms = this._forms.filter((f) => f === this._top || f === this._rest);
    this._uploads = {};
    IMAGE_KEYS.forEach((key) => {
      const box = document.createElement("div");
      box.className = "vbc-img";
      if (withCropper) {
        const label = document.createElement("div");
        label.className = "vbc-label";
        label.textContent = t(this._hass, `editor.${key}`);
        const hint = document.createElement("div");
        hint.className = "vbc-hint";
        hint.textContent = t(this._hass, "editor.crop_hint");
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
      this._imgWrap.appendChild(box);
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
    const ratio = Number(this._config.aspect_ratio);
    Object.entries(this._uploads || {}).forEach(([key, up]) => {
      up.hass = this._hass;
      up.cropOptions = { round: false, type: "image/jpeg", quality: 0.9, aspectRatio: ratio > 0 ? ratio : NaN };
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

if (!customElements.get("venetian-blind-card")) customElements.define("venetian-blind-card", VenetianBlindCard);
if (!customElements.get("venetian-blind-card-editor")) customElements.define("venetian-blind-card-editor", VenetianBlindCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "venetian-blind-card")) {
  window.customCards.push({
    type: "venetian-blind-card",
    name: "Venetian Blind Card",
    description: t(null, "description"),
    preview: true,
    documentationURL: "https://github.com/michaljarosik/ha-venetian-blind-card",
  });
}

console.info(`%c VENETIAN-BLIND-CARD %c v${CARD_VERSION} `, "color:#fff;background:#7e57c2;font-weight:700", "color:#7e57c2");
