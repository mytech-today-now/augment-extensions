/**
 * Source-grounded web-page style catalog.
 * Raw token and state values are curated from the pinned Provider Hub CSS.
 * Guidance fields are design interpretation, not declarations copied from the source app.
 */
import { WebPageStyle, WebPageStyleGuidance, WebPageStyleMode, WebPageStyleSourceTokens } from '../../types';

export const WEB_PAGE_STYLE_SOURCE = Object.freeze({
  stylesheet: 'https://github.com/mytech-today-now/providers-with-style/blob/d89081fd67cb13532b57981b87fd587adcd5a9dc/public/provider-hub.css',
  revision: 'd89081fd67cb13532b57981b87fd587adcd5a9dc',
  retrievedOn: '2026-12-09',
  sha256: '6A26F18C62D85B414069E0EC77CEE6F19B10433372E9B51F501454390F9621DF'
});

export const WEB_PAGE_STYLE_IDS = Object.freeze([
  "lcars",
  "winxp",
  "windows-11-mica",
  "glassmorphism",
  "neuomorphism",
  "bootstrap-3",
  "y2k-early-2000s",
  "early-web-1990s",
  "memphis-corporate",
  "flat-design",
  "cinematic",
  "material-design",
  "neo-brutalism",
  "pixel-8bit",
  "corporate-clean",
  "psychedelic-blotter",
  "swiss-modernist",
  "windows-31-program-manager",
  "ibm-pc-monochrome-terminal",
  "web2-glossy",
  "material-you",
  "skeuomorphism",
  "fluent-design",
  "soft-ui",
  "brutalist-web",
  "retro-futurism",
  "hand-drawn",
  "isometric",
  "neon-noir",
  "androidmaterial",
  "antidesign",
  "aol",
  "aperture",
  "aqua",
  "artdeco",
  "artnouveau",
  "artsandcrafts",
  "asciiart",
  "atarigem",
  "atlassian",
  "atomic"
] as const);
export type WebPageStyleId = typeof WEB_PAGE_STYLE_IDS[number];

const SOURCE_TOKENS = {
  "lcars": {
    "--bg": "#000000",
    "--bg-alt": "#000000",
    "--card": "#000000",
    "--text": "#ffcc66",
    "--muted": "#cc8844",
    "--accent": "#ff9900",
    "--accent-2": "#cc99ff",
    "--accent-3": "#ffcc66",
    "--accent-4": "#7788ff",
    "--accent-5": "#ff6644",
    "--accent-6": "#cc6600",
    "--border": "#ff9900",
    "--header-bg": "#ff9900",
    "--header-hover": "#ffbb33",
    "--header-fg": "#000000",
    "--success": "#88cc44",
    "--danger": "#ff5555",
    "--warning-bg": "#140a00",
    "--warning-border": "#ff9900",
    "--chip-bg": "#ff9900",
    "--chip-text": "#000000",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Arial Narrow\", \"Helvetica Neue Condensed\", \"Franklin Gothic Medium\", \"Segoe UI\", sans-serif",
    "--link": "#ffeeaa",
    "--btn-shadow": "none",
    "--table-header": "#ff9900",
    "--table-even": "#000000",
    "--table-hover": "#1a0f00",
    "--resizer": "#cc6600",
    "--modal-bg": "#000000",
    "--on-accent": "#000000",
    "--on-accent-3": "#000000",
    "--sidebar-bg": "#000000",
    "--field-bg": "#000000",
    "--overlay": "rgba(0, 0, 0, 0.78)",
    "--scrollbar-size": "18px",
    "--scrollbar-radius": "9px",
    "--scrollbar-track-bg": "#000",
    "--scrollbar-thumb-bg": "#ff9900",
    "--scrollbar-thumb-hover-bg": "#ffcc66",
    "--scrollbar-thumb-active-bg": "#cc99ff",
    "--scrollbar-border": "#000",
    "--scrollbar-corner": "#000",
    "--scrollbar-button-bg": "#cc6600"
  },
  "winxp": {
    "--bg": "#3a6ea5",
    "--bg-alt": "#ece9d8",
    "--card": "#ece9d8",
    "--text": "#000000",
    "--muted": "#3d3d3d",
    "--accent": "#316ac5",
    "--accent-2": "#3c8d11",
    "--accent-3": "#f2c14e",
    "--accent-4": "#0054e3",
    "--accent-5": "#c75050",
    "--accent-6": "#245edb",
    "--border": "#0054e3",
    "--header-bg": "#0054e3",
    "--header-hover": "#1665c0",
    "--header-fg": "#ffffff",
    "--success": "#3c8d11",
    "--danger": "#c75050",
    "--warning-bg": "#ffffe1",
    "--warning-border": "#c4a000",
    "--chip-bg": "#d4d0c8",
    "--chip-text": "#000000",
    "--shadow": "2px 2px 6px rgba(0, 0, 0, 0.35)",
    "--radius": "8px",
    "--radius-sm": "4px",
    "--font": "Tahoma, \"Segoe UI\", \"Trebuchet MS\", sans-serif",
    "--link": "#0066cc",
    "--btn-shadow": "none",
    "--table-header": "#0054e3",
    "--table-even": "#ffffff",
    "--table-hover": "#c6dffe",
    "--resizer": "#0054e3",
    "--modal-bg": "#ece9d8",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#000000",
    "--sidebar-bg": "#ece9d8",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(10, 36, 106, 0.38)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0",
    "--scrollbar-track-bg": "#ece9d8",
    "--scrollbar-thumb-bg": "#c1d2ee",
    "--scrollbar-border": "#0054e3"
  },
  "windows-11-mica": {
    "--bg": "#eef3fb",
    "--bg-alt": "rgba(255, 255, 255, 0.62)",
    "--card": "rgba(255, 255, 255, 0.78)",
    "--text": "#1b1b1f",
    "--muted": "#5b6573",
    "--accent": "#005fb8",
    "--accent-2": "#003d92",
    "--accent-3": "#60cdff",
    "--accent-4": "#8764b8",
    "--accent-5": "#c42b1c",
    "--accent-6": "#0f6cbd",
    "--border": "rgba(0, 0, 0, 0.08)",
    "--header-bg": "#0f6cbd",
    "--header-hover": "#115ea3",
    "--header-fg": "#ffffff",
    "--success": "#0f7b0f",
    "--danger": "#c42b1c",
    "--warning-bg": "#fff4ce",
    "--warning-border": "#9d7a00",
    "--chip-bg": "rgba(15, 108, 189, 0.12)",
    "--chip-text": "#0c3b66",
    "--shadow": "0 8px 24px rgba(15, 23, 42, 0.10)",
    "--radius": "8px",
    "--radius-sm": "6px",
    "--font": "\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif",
    "--link": "#003d92",
    "--btn-shadow": "none",
    "--table-header": "#f3f6fb",
    "--table-even": "rgba(255, 255, 255, 0.4)",
    "--table-hover": "rgba(15, 108, 189, 0.10)",
    "--resizer": "#0f6cbd",
    "--modal-bg": "rgba(255, 255, 255, 0.92)",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#052338",
    "--sidebar-bg": "rgba(246, 249, 254, 0.72)",
    "--field-bg": "rgba(255, 255, 255, 0.94)",
    "--overlay": "rgba(27, 27, 31, 0.28)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "8px"
  },
  "glassmorphism": {
    "--bg": "#0b1224",
    "--bg-alt": "rgba(18, 28, 54, 0.55)",
    "--card": "rgba(255, 255, 255, 0.10)",
    "--text": "#f4f7ff",
    "--muted": "#b7c4e0",
    "--accent": "#7dd3fc",
    "--accent-2": "#a78bfa",
    "--accent-3": "#f9a8d4",
    "--accent-4": "#38bdf8",
    "--accent-5": "#fb7185",
    "--accent-6": "#34d399",
    "--border": "rgba(255, 255, 255, 0.28)",
    "--header-bg": "rgba(8, 16, 40, 0.72)",
    "--header-hover": "rgba(125, 211, 252, 0.25)",
    "--header-fg": "#e0f2fe",
    "--success": "#34d399",
    "--danger": "#fb7185",
    "--warning-bg": "rgba(253, 224, 71, 0.16)",
    "--warning-border": "#facc15",
    "--chip-bg": "rgba(125, 211, 252, 0.16)",
    "--chip-text": "#e0f2fe",
    "--shadow": "0 18px 50px rgba(3, 8, 24, 0.45), inset 0 1px 0 rgba(255,255,255,0.28)",
    "--radius": "18px",
    "--radius-sm": "12px",
    "--font": "\"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif",
    "--link": "#7dd3fc",
    "--btn-shadow": "inset 0 1px 0 rgba(255,255,255,0.35)",
    "--table-header": "rgba(8, 16, 40, 0.72)",
    "--table-even": "rgba(255,255,255,0.04)",
    "--table-hover": "rgba(125, 211, 252, 0.12)",
    "--resizer": "#7dd3fc",
    "--modal-bg": "rgba(16, 24, 48, 0.72)",
    "--on-accent": "#082033",
    "--on-accent-3": "#3b1020",
    "--sidebar-bg": "rgba(255,255,255,0.08)",
    "--field-bg": "rgba(8, 16, 40, 0.45)",
    "--overlay": "rgba(4, 8, 20, 0.55)"
  },
  "neuomorphism": {
    "--bg": "#e6e2da",
    "--bg-alt": "#ddd8cf",
    "--card": "#ebe7df",
    "--text": "#3a3a36",
    "--muted": "#6e6a62",
    "--accent": "#7d8b6a",
    "--accent-2": "#9aa384",
    "--accent-3": "#c4a574",
    "--accent-4": "#8b7d6a",
    "--accent-5": "#5c6550",
    "--accent-6": "#b7c4a4",
    "--border": "#d2ccc2",
    "--header-bg": "#ebe7df",
    "--header-hover": "#d8d3c8",
    "--header-fg": "#3a3a36",
    "--success": "#4f7a4a",
    "--danger": "#a0564a",
    "--warning-bg": "#efe6d4",
    "--warning-border": "#c4a574",
    "--chip-bg": "#ebe7df",
    "--chip-text": "#3a3a36",
    "--shadow": "8px 8px 16px #c5bfb4, -8px -8px 16px #ffffff",
    "--radius": "18px",
    "--radius-sm": "12px",
    "--font": "\"Segoe UI\", \"Nunito Sans\", system-ui, sans-serif",
    "--link": "#5c6550",
    "--btn-shadow": "6px 6px 12px #c5bfb4, -6px -6px 12px #ffffff",
    "--table-header": "#ddd8cf",
    "--table-even": "#e6e2da",
    "--table-hover": "#d8e0d0",
    "--resizer": "#c5bfb4",
    "--modal-bg": "#ebe7df",
    "--on-accent": "#f7f4ee",
    "--on-accent-3": "#3a3a36",
    "--sidebar-bg": "#e6e2da",
    "--field-bg": "#ddd8cf",
    "--overlay": "rgba(58,58,54,0.35)",
    "--neo-hi": "#ffffff",
    "--neo-lo": "#c5bfb4",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "999px"
  },
  "bootstrap-3": {
    "--bg": "#f5f5f5",
    "--bg-alt": "#eeeeee",
    "--card": "#ffffff",
    "--text": "#333333",
    "--muted": "#777777",
    "--accent": "#337ab7",
    "--accent-2": "#286090",
    "--accent-3": "#5cb85c",
    "--accent-4": "#f0ad4e",
    "--accent-5": "#d9534f",
    "--accent-6": "#5bc0de",
    "--border": "#dddddd",
    "--header-bg": "#337ab7",
    "--header-hover": "#286090",
    "--header-fg": "#ffffff",
    "--success": "#5cb85c",
    "--danger": "#d9534f",
    "--warning-bg": "#fcf8e3",
    "--warning-border": "#faebcc",
    "--chip-bg": "#777777",
    "--chip-text": "#ffffff",
    "--shadow": "0 1px 1px rgba(0,0,0,0.05)",
    "--radius": "4px",
    "--radius-sm": "3px",
    "--font": "Helvetica, \"Helvetica Neue\", Arial, sans-serif",
    "--link": "#337ab7",
    "--btn-shadow": "inset 0 1px 0 rgba(255,255,255,0.15), 0 1px 1px rgba(0,0,0,0.075)",
    "--table-header": "#f5f5f5",
    "--table-even": "#f9f9f9",
    "--table-hover": "#f5f5f5",
    "--resizer": "#337ab7",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#ffffff",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.5)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "4px"
  },
  "y2k-early-2000s": {
    "--bg": "#d4e4f7",
    "--bg-alt": "#c5d8f0",
    "--card": "linear-gradient(180deg, #f7fbff 0%, #e4eef8 100%)",
    "--text": "#12304a",
    "--muted": "#3d5a78",
    "--accent": "#00b7ff",
    "--accent-2": "#7c4dff",
    "--accent-3": "#ff4fd8",
    "--accent-4": "#c0c8d4",
    "--accent-5": "#4fc3f7",
    "--accent-6": "#b388ff",
    "--border": "#9eb6d4",
    "--header-bg": "linear-gradient(180deg, #7ecbff 0%, #3aa0e8 50%, #2b7fc4 100%)",
    "--header-hover": "#2b7fc4",
    "--header-fg": "#ffffff",
    "--success": "#00c853",
    "--danger": "#ff1744",
    "--warning-bg": "#fff8e1",
    "--warning-border": "#ffd54f",
    "--chip-bg": "#7c4dff",
    "--chip-text": "#ffffff",
    "--shadow": "0 4px 12px rgba(30,80,140,0.25), inset 0 1px 0 rgba(255,255,255,0.8)",
    "--radius": "16px",
    "--radius-sm": "999px",
    "--font": "Tahoma, \"Trebuchet MS\", Verdana, sans-serif",
    "--link": "#0044cc",
    "--btn-shadow": "0 2px 0 #2b7fc4, inset 0 1px 0 rgba(255,255,255,0.7)",
    "--table-header": "#3aa0e8",
    "--table-even": "#eef5fc",
    "--table-hover": "#d4ecff",
    "--resizer": "#7c4dff",
    "--modal-bg": "#f4f8ff",
    "--on-accent": "#052033",
    "--sidebar-bg": "linear-gradient(180deg, #eef5ff 0%, #cfe0f4 100%)",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(18,48,74,0.45)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "8px"
  },
  "early-web-1990s": {
    "--bg": "#c0c0c0",
    "--bg-alt": "#d4d4d4",
    "--card": "#ffffff",
    "--text": "#000000",
    "--muted": "#333333",
    "--accent": "#000080",
    "--accent-2": "#0000ee",
    "--accent-3": "#008000",
    "--accent-4": "#ffff00",
    "--accent-5": "#800000",
    "--accent-6": "#008080",
    "--border": "#808080",
    "--header-bg": "#000080",
    "--header-hover": "#000060",
    "--header-fg": "#ffffff",
    "--success": "#008000",
    "--danger": "#800000",
    "--warning-bg": "#ffffcc",
    "--warning-border": "#808000",
    "--chip-bg": "#000080",
    "--chip-text": "#ffffff",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Times New Roman\", Times, serif",
    "--link": "#0000ee",
    "--btn-shadow": "none",
    "--table-header": "#000080",
    "--table-even": "#f0f0f0",
    "--table-hover": "#ffffcc",
    "--resizer": "#000080",
    "--modal-bg": "#c0c0c0",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#c0c0c0",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.45)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "memphis-corporate": {
    "--bg": "#faf6ef",
    "--bg-alt": "#f3ece0",
    "--card": "#fffdf8",
    "--text": "#1a1a1a",
    "--muted": "#5a5348",
    "--accent": "#e85d4c",
    "--accent-2": "#2d5be3",
    "--accent-3": "#e2b007",
    "--accent-4": "#00a8a8",
    "--accent-5": "#1a1a1a",
    "--accent-6": "#f26b8a",
    "--border": "#1a1a1a",
    "--header-bg": "#2d5be3",
    "--header-hover": "#1a1a1a",
    "--header-fg": "#fffdf8",
    "--success": "#00a8a8",
    "--danger": "#e85d4c",
    "--warning-bg": "#fff4cc",
    "--warning-border": "#e2b007",
    "--chip-bg": "#e85d4c",
    "--chip-text": "#fffdf8",
    "--shadow": "none",
    "--radius": "18px",
    "--radius-sm": "8px",
    "--font": "\"Trebuchet MS\", \"Segoe UI\", Arial, sans-serif",
    "--link": "#2d5be3",
    "--btn-shadow": "none",
    "--table-header": "#1a1a1a",
    "--table-even": "#faf6ef",
    "--table-hover": "#ffe7c2",
    "--resizer": "#e85d4c",
    "--modal-bg": "#fffdf8",
    "--on-accent": "#fffdf8",
    "--sidebar-bg": "#faf6ef",
    "--field-bg": "#fffdf8",
    "--overlay": "rgba(26,26,26,0.4)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "flat-design": {
    "--bg": "#ecf0f1",
    "--bg-alt": "#dde4e6",
    "--card": "#ffffff",
    "--text": "#2c3e50",
    "--muted": "#7f8c8d",
    "--accent": "#3498db",
    "--accent-2": "#2980b9",
    "--accent-3": "#1abc9c",
    "--accent-4": "#e67e22",
    "--accent-5": "#e74c3c",
    "--accent-6": "#9b59b6",
    "--border": "#bdc3c7",
    "--header-bg": "#2980b9",
    "--header-hover": "#1f6391",
    "--header-fg": "#ffffff",
    "--success": "#27ae60",
    "--danger": "#e74c3c",
    "--warning-bg": "#fdebd0",
    "--warning-border": "#e67e22",
    "--chip-bg": "#3498db",
    "--chip-text": "#ffffff",
    "--shadow": "none",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "\"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif",
    "--link": "#2980b9",
    "--btn-shadow": "none",
    "--table-header": "#2980b9",
    "--table-even": "#f7f9fa",
    "--table-hover": "#d6eaf8",
    "--resizer": "#3498db",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#2c3e50",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(44,62,80,0.45)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "0"
  },
  "cinematic": {
    "--bg": "#ebe4d4",
    "--bg-alt": "#ddd4c2",
    "--card": "#f6f1e6",
    "--text": "#1c1610",
    "--muted": "#6a5d4c",
    "--accent": "#b45309",
    "--accent-2": "#7f1d1d",
    "--accent-3": "#c9a227",
    "--accent-4": "#3f3a32",
    "--accent-5": "#92400e",
    "--accent-6": "#44403c",
    "--border": "#c4b8a4",
    "--header-bg": "#1c1610",
    "--header-hover": "#3f3a32",
    "--header-fg": "#f6f1e6",
    "--success": "#3f6212",
    "--danger": "#7f1d1d",
    "--warning-bg": "#f5e6c8",
    "--warning-border": "#b45309",
    "--chip-bg": "#1c1610",
    "--chip-text": "#f6f1e6",
    "--shadow": "0 8px 24px rgba(28,22,16,0.18)",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "Georgia, \"Palatino Linotype\", \"Times New Roman\", serif",
    "--link": "#7f1d1d",
    "--btn-shadow": "none",
    "--table-header": "#1c1610",
    "--table-even": "#f0eadc",
    "--table-hover": "#e7d7b8",
    "--resizer": "#b45309",
    "--modal-bg": "#f6f1e6",
    "--on-accent": "#f6f1e6",
    "--sidebar-bg": "#1c1610",
    "--field-bg": "#f6f1e6",
    "--overlay": "rgba(12,10,8,0.55)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "0"
  },
  "material-design": {
    "--bg": "#fafafa",
    "--bg-alt": "#f5f5f5",
    "--card": "#ffffff",
    "--text": "#212121",
    "--muted": "#616161",
    "--accent": "#1976d2",
    "--accent-2": "#1565c0",
    "--accent-3": "#26a69a",
    "--accent-4": "#ffb300",
    "--accent-5": "#e53935",
    "--accent-6": "#7e57c2",
    "--border": "#e0e0e0",
    "--header-bg": "#1976d2",
    "--header-hover": "#1565c0",
    "--header-fg": "#ffffff",
    "--success": "#2e7d32",
    "--danger": "#e53935",
    "--warning-bg": "#fff8e1",
    "--warning-border": "#ffb300",
    "--chip-bg": "#e3f2fd",
    "--chip-text": "#1565c0",
    "--shadow": "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
    "--radius": "4px",
    "--radius-sm": "4px",
    "--font": "Roboto, \"Segoe UI\", Helvetica, Arial, sans-serif",
    "--link": "#1565c0",
    "--btn-shadow": "0 1px 3px rgba(0,0,0,0.2)",
    "--table-header": "#1976d2",
    "--table-even": "#fafafa",
    "--table-hover": "#e3f2fd",
    "--resizer": "#1976d2",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#ffffff",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.32)",
    "--scrollbar-size": "8px",
    "--scrollbar-radius": "4px"
  },
  "neo-brutalism": {
    "--bg": "#fff7e8",
    "--bg-alt": "#ffe9b8",
    "--card": "#ffffff",
    "--text": "#111111",
    "--muted": "#444444",
    "--accent": "#ffe600",
    "--accent-2": "#3d5afe",
    "--accent-3": "#ff4d8d",
    "--accent-4": "#22c55e",
    "--accent-5": "#111111",
    "--accent-6": "#ff7a18",
    "--border": "#111111",
    "--header-bg": "#111111",
    "--header-hover": "#3d5afe",
    "--header-fg": "#ffe600",
    "--success": "#15803d",
    "--danger": "#dc2626",
    "--warning-bg": "#ffe600",
    "--warning-border": "#111111",
    "--chip-bg": "#ffe600",
    "--chip-text": "#111111",
    "--shadow": "4px 4px 0 #111111",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "Arial, Helvetica, sans-serif",
    "--link": "#3d5afe",
    "--btn-shadow": "4px 4px 0 #111",
    "--table-header": "#111111",
    "--table-even": "#fff7e8",
    "--table-hover": "#ffe600",
    "--resizer": "#ff4d8d",
    "--modal-bg": "#ffffff",
    "--on-accent": "#111111",
    "--sidebar-bg": "#fff7e8",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(17,17,17,0.45)",
    "--scrollbar-size": "14px",
    "--scrollbar-radius": "0"
  },
  "pixel-8bit": {
    "--bg": "#1a1c2c",
    "--bg-alt": "#262b44",
    "--card": "#2b2f4a",
    "--text": "#f4f4f4",
    "--muted": "#a0a7c2",
    "--accent": "#e85d75",
    "--accent-2": "#5fcde4",
    "--accent-3": "#fee761",
    "--accent-4": "#3e8948",
    "--accent-5": "#b33831",
    "--accent-6": "#e85d75",
    "--border": "#f4f4f4",
    "--header-bg": "#e85d75",
    "--header-hover": "#b33831",
    "--header-fg": "#1a1c2c",
    "--success": "#3e8948",
    "--danger": "#b33831",
    "--warning-bg": "#3a3210",
    "--warning-border": "#fee761",
    "--chip-bg": "#1a1c2c",
    "--chip-text": "#fee761",
    "--shadow": "4px 4px 0 #0d0e16",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Courier New\", \"Lucida Console\", ui-monospace, monospace",
    "--link": "#5fcde4",
    "--btn-shadow": "3px 3px 0 #0d0e16",
    "--table-header": "#e85d75",
    "--table-even": "#23263c",
    "--table-hover": "#3a3150",
    "--resizer": "#fee761",
    "--modal-bg": "#2b2f4a",
    "--on-accent": "#1a1c2c",
    "--on-accent-3": "#1a1c2c",
    "--sidebar-bg": "#262b44",
    "--field-bg": "#1a1c2c",
    "--overlay": "rgba(13, 14, 22, 0.78)",
    "--scrollbar-radius": "0",
    "--scrollbar-size": "16px"
  },
  "corporate-clean": {
    "--bg": "#f4f7fa",
    "--bg-alt": "#e8eef4",
    "--card": "#ffffff",
    "--text": "#1c2430",
    "--muted": "#5b6775",
    "--accent": "#0b7a75",
    "--accent-2": "#0f4c81",
    "--accent-3": "#c9a227",
    "--accent-4": "#2f6fed",
    "--accent-5": "#b42318",
    "--accent-6": "#0b7a75",
    "--border": "#d5dee7",
    "--header-bg": "#0f4c81",
    "--header-hover": "#0b3b63",
    "--header-fg": "#ffffff",
    "--success": "#067647",
    "--danger": "#b42318",
    "--warning-bg": "#fff8e8",
    "--warning-border": "#c9a227",
    "--chip-bg": "#e6f3f2",
    "--chip-text": "#0b4f4c",
    "--shadow": "0 1px 2px rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.06)",
    "--radius": "6px",
    "--radius-sm": "4px",
    "--font": "\"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif",
    "--link": "#0f4c81",
    "--btn-shadow": "none",
    "--table-header": "#0f4c81",
    "--table-even": "#f7fafc",
    "--table-hover": "#e8f2f1",
    "--resizer": "#0b7a75",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#1c2430",
    "--sidebar-bg": "#ffffff",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(15, 23, 42, 0.45)"
  },
  "psychedelic-blotter": {
    "--bg": "#d9c49a",
    "--bg-alt": "#ead7b0",
    "--card": "#f4e6c4",
    "--text": "#14110c",
    "--muted": "#5c4630",
    "--accent": "#ff2d7b",
    "--accent-2": "#6b00b8",
    "--accent-3": "#ffe600",
    "--accent-4": "#00d0c8",
    "--accent-5": "#ff7a18",
    "--accent-6": "#39c424",
    "--border": "#14110c",
    "--header-bg": "#ff2d7b",
    "--header-hover": "#c4006a",
    "--header-fg": "#14110c",
    "--success": "#147a32",
    "--danger": "#9b1c1c",
    "--warning-bg": "#fff3a8",
    "--warning-border": "#ff7a18",
    "--chip-bg": "#ff2d7b",
    "--chip-text": "#fff8e8",
    "--shadow": "none",
    "--radius": "2px",
    "--radius-sm": "0",
    "--font": "Georgia, \"Palatino Linotype\", \"Times New Roman\", serif",
    "--link": "#6b00b8",
    "--btn-shadow": "none",
    "--table-header": "#14110c",
    "--table-even": "#f8edcf",
    "--table-hover": "#ffe08a",
    "--resizer": "#ff2d7b",
    "--modal-bg": "#f4e6c4",
    "--on-accent": "#fff8e8",
    "--on-accent-3": "#14110c",
    "--sidebar-bg": "#ead7b0",
    "--field-bg": "#fff8e8",
    "--overlay": "rgba(20, 17, 12, 0.55)",
    "--blotter-ink": "#14110c",
    "--blotter-paper": "#f4e6c4",
    "--blotter-stamp-radius": "4px",
    "--blotter-stamp-mask": "radial-gradient(50% 50%, #0000 66%, #000 67%) round\n      var(--blotter-stamp-radius) var(--blotter-stamp-radius) /\n      calc(var(--blotter-stamp-radius) + var(--blotter-stamp-radius))\n      calc(var(--blotter-stamp-radius) + var(--blotter-stamp-radius)),\n    conic-gradient(#000 0 0) content-box",
    "--scrollbar-size": "14px",
    "--scrollbar-radius": "0"
  },
  "swiss-modernist": {
    "--bg": "#f3efe6",
    "--bg-alt": "#e7e2d6",
    "--card": "#f7f4ee",
    "--text": "#111111",
    "--muted": "#5c5c5c",
    "--accent": "#e30613",
    "--accent-2": "#0047ab",
    "--accent-3": "#d4a017",
    "--accent-4": "#007a7a",
    "--accent-5": "#e30613",
    "--accent-6": "#111111",
    "--border": "#111111",
    "--header-bg": "#111111",
    "--header-hover": "#e30613",
    "--header-fg": "#f3efe6",
    "--success": "#0b5c2e",
    "--danger": "#e30613",
    "--warning-bg": "#f3efe6",
    "--warning-border": "#e30613",
    "--chip-bg": "#111111",
    "--chip-text": "#f3efe6",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "Helvetica, \"Helvetica Neue\", Arial, sans-serif",
    "--link": "#0047ab",
    "--btn-shadow": "none",
    "--table-header": "#111111",
    "--table-even": "#ece7db",
    "--table-hover": "#f6d5d7",
    "--resizer": "#e30613",
    "--modal-bg": "#f7f4ee",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#111111",
    "--sidebar-bg": "#f7f4ee",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(17, 17, 17, 0.45)",
    "--swiss-red": "#e30613",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "0"
  },
  "windows-31-program-manager": {
    "--bg": "#808080",
    "--bg-alt": "#c0c0c0",
    "--card": "#c0c0c0",
    "--text": "#000000",
    "--muted": "#404040",
    "--accent": "#000080",
    "--accent-2": "#4b006e",
    "--accent-3": "#808080",
    "--accent-4": "#000080",
    "--accent-5": "#800000",
    "--accent-6": "#008080",
    "--border": "#000000",
    "--header-bg": "#000080",
    "--header-hover": "#000060",
    "--header-fg": "#ffffff",
    "--success": "#008000",
    "--danger": "#800000",
    "--warning-bg": "#ffffcc",
    "--warning-border": "#808000",
    "--chip-bg": "#c0c0c0",
    "--chip-text": "#000000",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"MS Sans Serif\", \"Microsoft Sans Serif\", Tahoma, Arial, sans-serif",
    "--link": "#000080",
    "--btn-shadow": "none",
    "--table-header": "#c0c0c0",
    "--table-even": "#ffffff",
    "--table-hover": "#000080",
    "--resizer": "#000080",
    "--modal-bg": "#c0c0c0",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#000000",
    "--sidebar-bg": "#c0c0c0",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0, 0, 0, 0.35)",
    "--win31-face": "#c0c0c0",
    "--win31-hi": "#ffffff",
    "--win31-light": "#dfdfdf",
    "--win31-shadow": "#808080",
    "--win31-dk": "#000000",
    "--win31-title": "#000080",
    "--win31-raised": "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #000000, inset 2px 2px 0 #dfdfdf, inset -2px -2px 0 #808080",
    "--win31-inset": "inset 1px 1px 0 #808080, inset -1px -1px 0 #ffffff, inset 2px 2px 0 #000000, inset -2px -2px 0 #dfdfdf",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "ibm-pc-monochrome-terminal": {
    "--bg": "#d7e6d4",
    "--bg-alt": "#c5d8c2",
    "--card": "#e4f0e2",
    "--text": "#0a2a14",
    "--muted": "#24583a",
    "--accent": "#0a2a14",
    "--accent-2": "#176b38",
    "--accent-3": "#24d966",
    "--accent-4": "#03140c",
    "--accent-5": "#0d7a3a",
    "--accent-6": "#65ff91",
    "--border": "#176b38",
    "--header-bg": "#0a2a14",
    "--header-hover": "#03140c",
    "--header-fg": "#d7e6d4",
    "--success": "#0d7a3a",
    "--danger": "#0a2a14",
    "--warning-bg": "#c5d8c2",
    "--warning-border": "#176b38",
    "--chip-bg": "#0a2a14",
    "--chip-text": "#d7e6d4",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Lucida Console\", \"Courier New\", Consolas, Monaco, monospace",
    "--link": "#03140c",
    "--btn-shadow": "none",
    "--table-header": "#0a2a14",
    "--table-even": "#cfe3cc",
    "--table-hover": "#0a2a14",
    "--resizer": "#176b38",
    "--modal-bg": "#e4f0e2",
    "--on-accent": "#d7e6d4",
    "--on-accent-3": "#0a2a14",
    "--sidebar-bg": "#c5d8c2",
    "--field-bg": "#eef6ec",
    "--overlay": "rgba(3, 20, 12, 0.55)",
    "--phos": "#0a2a14",
    "--phos-dim": "#24583a",
    "--phos-bright": "#03140c",
    "--phos-bloom": "#176b38",
    "--screen": "#d7e6d4",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "web2-glossy": {
    "--bg": "#dbe8f8",
    "--bg-alt": "#c5d8f2",
    "--card": "#ffffff",
    "--text": "#1f2a38",
    "--muted": "#4a5b70",
    "--accent": "#2b7de9",
    "--accent-2": "#1a5fb4",
    "--accent-3": "#f4a261",
    "--accent-4": "#3ecf8e",
    "--accent-5": "#e76f51",
    "--accent-6": "#6bb3ff",
    "--border": "#9ec3e8",
    "--header-bg": "#2b7de9",
    "--header-hover": "#1a5fb4",
    "--header-fg": "#ffffff",
    "--success": "#15803d",
    "--danger": "#c2410c",
    "--warning-bg": "#fff3cd",
    "--warning-border": "#f4a261",
    "--chip-bg": "#c5dbf5",
    "--chip-text": "#1a3a6b",
    "--shadow": "0 8px 18px rgba(26, 95, 180, 0.18)",
    "--radius": "14px",
    "--radius-sm": "10px",
    "--font": "\"Trebuchet MS\", \"Lucida Grande\", Arial, sans-serif",
    "--link": "#1a5fb4",
    "--btn-shadow": "0 3px 0 #1a5fb4, inset 0 1px 0 rgba(255,255,255,0.55)",
    "--table-header": "#2b7de9",
    "--table-even": "#f3f8ff",
    "--table-hover": "#d6eaff",
    "--resizer": "#2b7de9",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--on-accent-3": "#3b2108",
    "--sidebar-bg": "#ffffff",
    "--field-bg": "#f4f8ff",
    "--overlay": "rgba(20, 48, 90, 0.42)"
  },
  "material-you": {
    "--bg": "#fffbfe",
    "--bg-alt": "#f3edf7",
    "--card": "#fffbfe",
    "--text": "#1d1b20",
    "--muted": "#49454f",
    "--accent": "#6750a4",
    "--accent-2": "#625b71",
    "--accent-3": "#7d5260",
    "--accent-4": "#d0bcff",
    "--accent-5": "#b3261e",
    "--border": "#cac4d0",
    "--header-bg": "#6750a4",
    "--header-hover": "#4f378b",
    "--header-fg": "#ffffff",
    "--success": "#386a20",
    "--danger": "#b3261e",
    "--warning-bg": "#fff8e8",
    "--warning-border": "#e9c46a",
    "--chip-bg": "#e8def8",
    "--chip-text": "#1d192b",
    "--shadow": "0 1px 3px rgba(29,27,32,0.15)",
    "--radius": "20px",
    "--radius-sm": "12px",
    "--font": "Roboto, \"Google Sans\", \"Segoe UI\", sans-serif",
    "--link": "#6750a4",
    "--table-header": "#eaddff",
    "--table-even": "#f7f2fa",
    "--table-hover": "#e8def8",
    "--resizer": "#6750a4",
    "--modal-bg": "#fffbfe",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#f7f2fa",
    "--field-bg": "#e7e0ec",
    "--overlay": "rgba(29,27,32,0.4)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "20px"
  },
  "skeuomorphism": {
    "--bg": "#c8b79a",
    "--bg-alt": "#b9a888",
    "--card": "#e8dcc4",
    "--text": "#2a2118",
    "--muted": "#5c4d3a",
    "--accent": "#7a4a22",
    "--accent-2": "#c9a227",
    "--accent-3": "#3d5a45",
    "--border": "#6a5538",
    "--header-bg": "#5a3a22",
    "--header-hover": "#3d2716",
    "--header-fg": "#f4ead6",
    "--success": "#2f6b3a",
    "--danger": "#8b2e22",
    "--warning-bg": "#f0e0b0",
    "--warning-border": "#a67c2a",
    "--chip-bg": "#d9c8a4",
    "--chip-text": "#2a2118",
    "--shadow": "inset 0 1px 0 rgba(255,255,255,0.55), 0 3px 6px rgba(40,24,10,0.28)",
    "--radius": "10px",
    "--radius-sm": "6px",
    "--font": "Georgia, \"Palatino Linotype\", serif",
    "--link": "#6b3414",
    "--table-header": "#5a3a22",
    "--table-even": "#f0e6d0",
    "--table-hover": "#e2d0a8",
    "--resizer": "#7a4a22",
    "--modal-bg": "#efe4cc",
    "--on-accent": "#f4ead6",
    "--sidebar-bg": "#d7c6a4",
    "--field-bg": "#f7efdc",
    "--overlay": "rgba(40,24,10,0.45)",
    "--scrollbar-size": "14px",
    "--scrollbar-radius": "8px"
  },
  "fluent-design": {
    "--bg": "#f3f3f3",
    "--bg-alt": "#e6e6e6",
    "--card": "rgba(255,255,255,0.72)",
    "--text": "#1a1a1a",
    "--muted": "#5a5a5a",
    "--accent": "#0078d4",
    "--accent-2": "#005a9e",
    "--accent-3": "#00bcf2",
    "--border": "rgba(0,0,0,0.08)",
    "--header-bg": "#0078d4",
    "--header-hover": "#005a9e",
    "--header-fg": "#ffffff",
    "--success": "#107c10",
    "--danger": "#d13438",
    "--warning-bg": "#fff4ce",
    "--warning-border": "#ca5010",
    "--chip-bg": "#deecf9",
    "--chip-text": "#003966",
    "--shadow": "0 2px 6px rgba(0,0,0,0.08)",
    "--radius": "0",
    "--radius-sm": "2px",
    "--font": "\"Segoe UI\", Tahoma, sans-serif",
    "--link": "#0078d4",
    "--table-header": "#0078d4",
    "--table-even": "#f9f9f9",
    "--table-hover": "#deecf9",
    "--resizer": "#0078d4",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "rgba(243,243,243,0.86)",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.35)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "soft-ui": {
    "--bg": "#f5f5f7",
    "--bg-alt": "#ececef",
    "--card": "rgba(255,255,255,0.82)",
    "--text": "#1d1d1f",
    "--muted": "#6e6e73",
    "--accent": "#007aff",
    "--accent-2": "#5856d6",
    "--accent-3": "#34c759",
    "--border": "rgba(0,0,0,0.08)",
    "--header-bg": "#1d1d1f",
    "--header-hover": "#007aff",
    "--header-fg": "#f5f5f7",
    "--success": "#248a3d",
    "--danger": "#ff3b30",
    "--warning-bg": "#fff6e5",
    "--warning-border": "#ff9f0a",
    "--chip-bg": "#e8f1ff",
    "--chip-text": "#003e80",
    "--shadow": "0 8px 24px rgba(0,0,0,0.06)",
    "--radius": "14px",
    "--radius-sm": "10px",
    "--font": "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Segoe UI\", sans-serif",
    "--link": "#007aff",
    "--table-header": "#f5f5f7",
    "--table-even": "#fbfbfd",
    "--table-hover": "#e8f1ff",
    "--resizer": "#d2d2d7",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "rgba(245,245,247,0.88)",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.28)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "999px"
  },
  "brutalist-web": {
    "--bg": "#ffff00",
    "--bg-alt": "#ffffff",
    "--card": "#ffffff",
    "--text": "#000000",
    "--muted": "#222222",
    "--accent": "#0000ff",
    "--accent-2": "#ff0000",
    "--accent-3": "#000000",
    "--border": "#000000",
    "--header-bg": "#000000",
    "--header-hover": "#0000ff",
    "--header-fg": "#ffff00",
    "--success": "#008000",
    "--danger": "#ff0000",
    "--warning-bg": "#ffff00",
    "--warning-border": "#000000",
    "--chip-bg": "#000000",
    "--chip-text": "#ffff00",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "Times, \"Times New Roman\", serif",
    "--link": "#0000ff",
    "--table-header": "#000000",
    "--table-even": "#fff8a8",
    "--table-hover": "#ffffff",
    "--resizer": "#000000",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffff00",
    "--sidebar-bg": "#ffff00",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.45)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "retro-futurism": {
    "--bg": "#f4efe2",
    "--bg-alt": "#e7dcc4",
    "--card": "#fff8e8",
    "--text": "#1b2430",
    "--muted": "#5a4e3a",
    "--accent": "#e4572e",
    "--accent-2": "#1d8a8a",
    "--accent-3": "#f2c14e",
    "--border": "#1b2430",
    "--header-bg": "#1b2430",
    "--header-hover": "#e4572e",
    "--header-fg": "#f4efe2",
    "--success": "#1d8a8a",
    "--danger": "#b42318",
    "--warning-bg": "#fbe7b0",
    "--warning-border": "#e4572e",
    "--chip-bg": "#1d8a8a",
    "--chip-text": "#fff8e8",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Eurostile\", \"Bank Gothic\", \"Arial Narrow\", sans-serif",
    "--link": "#1d8a8a",
    "--table-header": "#1b2430",
    "--table-even": "#f8f1de",
    "--table-hover": "#fbe7b0",
    "--resizer": "#e4572e",
    "--modal-bg": "#fff8e8",
    "--on-accent": "#fff8e8",
    "--sidebar-bg": "#1b2430",
    "--field-bg": "#fff8e8",
    "--overlay": "rgba(27,36,48,0.5)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "hand-drawn": {
    "--bg": "#f4ecd8",
    "--bg-alt": "#ebe1c8",
    "--card": "#fffaf0",
    "--text": "#2b2416",
    "--muted": "#6a5c42",
    "--accent": "#c45c26",
    "--accent-2": "#2f6f6a",
    "--accent-3": "#4a3f9b",
    "--border": "#2b2416",
    "--header-bg": "#2b2416",
    "--header-hover": "#c45c26",
    "--header-fg": "#fffaf0",
    "--success": "#2f6f6a",
    "--danger": "#a33b2b",
    "--warning-bg": "#f8e3b0",
    "--warning-border": "#c45c26",
    "--chip-bg": "#fffaf0",
    "--chip-text": "#2b2416",
    "--shadow": "2px 3px 0 #2b2416",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "\"Segoe Print\", \"Bradley Hand\", \"Comic Neue\", \"Trebuchet MS\", cursive",
    "--link": "#4a3f9b",
    "--table-header": "#2b2416",
    "--table-even": "#f8f1de",
    "--table-hover": "#f3d9b4",
    "--resizer": "#c45c26",
    "--modal-bg": "#fffaf0",
    "--on-accent": "#fffaf0",
    "--sidebar-bg": "#ebe1c8",
    "--field-bg": "#fffaf0",
    "--overlay": "rgba(43,36,22,0.4)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "2px"
  },
  "isometric": {
    "--bg": "#e9eef5",
    "--bg-alt": "#d9e2ee",
    "--card": "#ffffff",
    "--text": "#1b2433",
    "--muted": "#5b6b80",
    "--accent": "#3d5afe",
    "--accent-2": "#00bfa5",
    "--accent-3": "#ff6e40",
    "--border": "#1b2433",
    "--header-bg": "#3d5afe",
    "--header-hover": "#1b2433",
    "--header-fg": "#ffffff",
    "--success": "#00897b",
    "--danger": "#e53935",
    "--warning-bg": "#fff3e0",
    "--warning-border": "#ff6e40",
    "--chip-bg": "#3d5afe",
    "--chip-text": "#ffffff",
    "--shadow": "8px 12px 0 #1b2433",
    "--radius": "6px",
    "--radius-sm": "4px",
    "--font": "\"Trebuchet MS\", \"Segoe UI\", sans-serif",
    "--link": "#3d5afe",
    "--table-header": "#1b2433",
    "--table-even": "#f4f7fb",
    "--table-hover": "#e3e9ff",
    "--resizer": "#00bfa5",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#d9e2ee",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(27,36,51,0.4)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "neon-noir": {
    "--bg": "#1a1424",
    "--bg-alt": "#241c32",
    "--card": "#1e1730",
    "--text": "#f4e9ff",
    "--muted": "#b49bc8",
    "--accent": "#39ffb4",
    "--accent-2": "#ff2bd6",
    "--accent-3": "#5ce1ff",
    "--border": "#39ffb4",
    "--header-bg": "#39ffb4",
    "--header-hover": "#5ce1ff",
    "--header-fg": "#0b0a10",
    "--success": "#39ffb4",
    "--danger": "#ff4d6d",
    "--warning-bg": "#2a1a10",
    "--warning-border": "#ffb703",
    "--chip-bg": "#241c32",
    "--chip-text": "#39ffb4",
    "--shadow": "0 0 16px rgba(57,255,180,0.25)",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "\"Segoe UI\", Helvetica, sans-serif",
    "--link": "#5ce1ff",
    "--table-header": "#120c1c",
    "--table-even": "#1a1424",
    "--table-hover": "#2a1840",
    "--resizer": "#ff2bd6",
    "--modal-bg": "#1e1730",
    "--on-accent": "#0b0a10",
    "--sidebar-bg": "#120c1c",
    "--field-bg": "#0b0a10",
    "--overlay": "rgba(8,6,14,0.72)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "0"
  },
  "androidmaterial": {
    "--bg": "#fafafa",
    "--bg-alt": "#eeeeee",
    "--card": "#ffffff",
    "--text": "#212121",
    "--muted": "#616161",
    "--accent": "#3f51b5",
    "--accent-2": "#ff4081",
    "--accent-3": "#009688",
    "--border": "#e0e0e0",
    "--header-bg": "#3f51b5",
    "--header-hover": "#303f9f",
    "--header-fg": "#ffffff",
    "--success": "#388e3c",
    "--danger": "#d32f2f",
    "--warning-bg": "#fff8e1",
    "--warning-border": "#ffa000",
    "--chip-bg": "#e8eaf6",
    "--chip-text": "#1a237e",
    "--shadow": "0 2px 4px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.12)",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "Roboto, \"Noto Sans\", \"Segoe UI\", sans-serif",
    "--link": "#3f51b5",
    "--table-header": "#3f51b5",
    "--table-even": "#f5f5f5",
    "--table-hover": "#e8eaf6",
    "--resizer": "#3f51b5",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#ffffff",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.32)",
    "--scrollbar-size": "8px",
    "--scrollbar-radius": "4px"
  },
  "antidesign": {
    "--bg": "#ffef00",
    "--bg-alt": "#ff2bd6",
    "--card": "#ffffff",
    "--text": "#111111",
    "--muted": "#222222",
    "--accent": "#2200ff",
    "--accent-2": "#ff2bd6",
    "--accent-3": "#00ff66",
    "--border": "#111111",
    "--header-bg": "#111111",
    "--header-hover": "#2200ff",
    "--header-fg": "#ffef00",
    "--success": "#008800",
    "--danger": "#cc0000",
    "--warning-bg": "#ffef00",
    "--warning-border": "#111",
    "--chip-bg": "#2200ff",
    "--chip-text": "#ffef00",
    "--shadow": "8px 8px 0 #111",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "Impact, Haettenschweiler, \"Arial Black\", sans-serif",
    "--link": "#2200ff",
    "--table-header": "#111111",
    "--table-even": "#fff8a0",
    "--table-hover": "#00ff66",
    "--resizer": "#ff2bd6",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffef00",
    "--sidebar-bg": "#ffef00",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.5)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "aol": {
    "--bg": "#c0c0c0",
    "--bg-alt": "#d4d4d4",
    "--card": "#ffffff",
    "--text": "#000000",
    "--muted": "#333333",
    "--accent": "#000080",
    "--accent-2": "#d4a017",
    "--accent-3": "#0000aa",
    "--border": "#808080",
    "--header-bg": "#000080",
    "--header-hover": "#0000aa",
    "--header-fg": "#ffffff",
    "--success": "#008000",
    "--danger": "#800000",
    "--warning-bg": "#ffffcc",
    "--warning-border": "#d4a017",
    "--chip-bg": "#000080",
    "--chip-text": "#ffffcc",
    "--shadow": "inset 1px 1px 0 #fff, inset -1px -1px 0 #808080",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "Tahoma, \"MS Sans Serif\", sans-serif",
    "--link": "#0000ee",
    "--table-header": "#000080",
    "--table-even": "#f4f4f4",
    "--table-hover": "#ffffcc",
    "--resizer": "#000080",
    "--modal-bg": "#d4d4d4",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#c0c0c0",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.35)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "aperture": {
    "--bg": "#1b1c1e",
    "--bg-alt": "#242628",
    "--card": "#2a2c2e",
    "--text": "#e8eaed",
    "--muted": "#9aa0a6",
    "--accent": "#4ea1ff",
    "--accent-2": "#7d8590",
    "--accent-3": "#3ddc97",
    "--border": "#3a3d40",
    "--header-bg": "#111213",
    "--header-hover": "#4ea1ff",
    "--header-fg": "#e8eaed",
    "--success": "#3ddc97",
    "--danger": "#ff6b6b",
    "--warning-bg": "#3a3020",
    "--warning-border": "#d4a017",
    "--chip-bg": "#1f3348",
    "--chip-text": "#8ec8ff",
    "--shadow": "0 1px 0 rgba(255,255,255,0.06), 0 8px 18px rgba(0,0,0,0.35)",
    "--radius": "4px",
    "--radius-sm": "3px",
    "--font": "\"Lucida Grande\", \"Segoe UI\", Tahoma, sans-serif",
    "--link": "#8ec8ff",
    "--table-header": "#111213",
    "--table-even": "#1f2123",
    "--table-hover": "#243044",
    "--resizer": "#4ea1ff",
    "--modal-bg": "#2a2c2e",
    "--on-accent": "#0b0c0d",
    "--sidebar-bg": "#161718",
    "--field-bg": "#111213",
    "--overlay": "rgba(0,0,0,0.55)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "2px"
  },
  "aqua": {
    "--bg": "#b9cde4",
    "--bg-alt": "#d5e4f3",
    "--card": "rgba(255,255,255,0.78)",
    "--text": "#1c2430",
    "--muted": "#4a5a6a",
    "--accent": "#1a74e8",
    "--accent-2": "#5aa7ff",
    "--accent-3": "#34c759",
    "--border": "rgba(255,255,255,0.7)",
    "--header-bg": "#4d90fe",
    "--header-hover": "#1a74e8",
    "--header-fg": "#ffffff",
    "--success": "#248a3d",
    "--danger": "#d94040",
    "--warning-bg": "#fff6d8",
    "--warning-border": "#e0b000",
    "--chip-bg": "#e8f2ff",
    "--chip-text": "#0b4a9e",
    "--shadow": "0 6px 16px rgba(40,80,140,0.22), inset 0 1px 0 #fff",
    "--radius": "12px",
    "--radius-sm": "10px",
    "--font": "\"Lucida Grande\", \"Segoe UI\", sans-serif",
    "--link": "#0b4a9e",
    "--table-header": "#4d90fe",
    "--table-even": "#f3f8ff",
    "--table-hover": "#d6e8ff",
    "--resizer": "#4d90fe",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "rgba(235,243,252,0.82)",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(40,60,90,0.35)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "8px"
  },
  "artdeco": {
    "--bg": "#0f0d0a",
    "--bg-alt": "#1a1610",
    "--card": "#17130e",
    "--text": "#f4ead0",
    "--muted": "#cbbba0",
    "--accent": "#d4af37",
    "--accent-2": "#0b3d2e",
    "--accent-3": "#7b1e3a",
    "--border": "#d4af37",
    "--header-bg": "#d4af37",
    "--header-hover": "#f4ead0",
    "--header-fg": "#0f0d0a",
    "--success": "#2f6b4a",
    "--danger": "#a33b2b",
    "--warning-bg": "#2a2210",
    "--warning-border": "#d4af37",
    "--chip-bg": "#0b3d2e",
    "--chip-text": "#d4af37",
    "--shadow": "0 0 0 1px #d4af37",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Century Gothic\", \"Futura\", \"Didot\", Georgia, serif",
    "--link": "#d4af37",
    "--table-header": "#0b3d2e",
    "--table-even": "#14110c",
    "--table-hover": "#2a2210",
    "--resizer": "#d4af37",
    "--modal-bg": "#17130e",
    "--on-accent": "#0f0d0a",
    "--sidebar-bg": "#14110c",
    "--field-bg": "#0f0d0a",
    "--overlay": "rgba(8,6,4,0.7)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "0"
  },
  "artnouveau": {
    "--bg": "#f3e6c9",
    "--bg-alt": "#e7d7b4",
    "--card": "#fff8e8",
    "--text": "#2a2416",
    "--muted": "#5c5340",
    "--accent": "#6b7f5a",
    "--accent-2": "#c4a35a",
    "--accent-3": "#7b3f5a",
    "--border": "#6b7f5a",
    "--header-bg": "#6b7f5a",
    "--header-hover": "#7b3f5a",
    "--header-fg": "#fff8e8",
    "--success": "#3d6b45",
    "--danger": "#a33b2b",
    "--warning-bg": "#f8e3b0",
    "--warning-border": "#c4a35a",
    "--chip-bg": "#e4eed8",
    "--chip-text": "#2a3a22",
    "--shadow": "0 8px 18px rgba(60,50,30,0.12)",
    "--radius": "22px",
    "--radius-sm": "16px",
    "--font": "Georgia, \"Palatino Linotype\", \"Times New Roman\", serif",
    "--link": "#7b3f5a",
    "--table-header": "#6b7f5a",
    "--table-even": "#f8f1de",
    "--table-hover": "#e4eed8",
    "--resizer": "#c4a35a",
    "--modal-bg": "#fff8e8",
    "--on-accent": "#fff8e8",
    "--sidebar-bg": "#e7d7b4",
    "--field-bg": "#fff8e8",
    "--overlay": "rgba(42,36,22,0.4)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "12px"
  },
  "artsandcrafts": {
    "--bg": "#efe4cc",
    "--bg-alt": "#e0d0b0",
    "--card": "#f7efdc",
    "--text": "#2a2118",
    "--muted": "#5c4d3a",
    "--accent": "#5c3a21",
    "--accent-2": "#4a5c32",
    "--accent-3": "#8b4518",
    "--border": "#5c3a21",
    "--header-bg": "#5c3a21",
    "--header-hover": "#4a5c32",
    "--header-fg": "#f7efdc",
    "--success": "#2f6b3a",
    "--danger": "#8b2e22",
    "--warning-bg": "#f0e0b0",
    "--warning-border": "#a67c2a",
    "--chip-bg": "#e0d0b0",
    "--chip-text": "#2a2118",
    "--shadow": "inset 0 0 0 1px #cbb48a, 0 3px 0 #5c3a21",
    "--radius": "2px",
    "--radius-sm": "2px",
    "--font": "Georgia, \"Palatino Linotype\", serif",
    "--link": "#5c3a21",
    "--table-header": "#5c3a21",
    "--table-even": "#f0e6d0",
    "--table-hover": "#e2d0a8",
    "--resizer": "#4a5c32",
    "--modal-bg": "#f7efdc",
    "--on-accent": "#f7efdc",
    "--sidebar-bg": "#e0d0b0",
    "--field-bg": "#f7efdc",
    "--overlay": "rgba(42,33,24,0.4)",
    "--scrollbar-size": "14px",
    "--scrollbar-radius": "2px"
  },
  "asciiart": {
    "--bg": "#0b0f0b",
    "--bg-alt": "#121812",
    "--card": "#101610",
    "--text": "#3cff6e",
    "--muted": "#2aa04a",
    "--accent": "#9affb0",
    "--accent-2": "#3cff6e",
    "--accent-3": "#ffe66d",
    "--border": "#3cff6e",
    "--header-bg": "#3cff6e",
    "--header-hover": "#9affb0",
    "--header-fg": "#0b0f0b",
    "--success": "#3cff6e",
    "--danger": "#ff6b6b",
    "--warning-bg": "#1a1a08",
    "--warning-border": "#ffe66d",
    "--chip-bg": "#0b0f0b",
    "--chip-text": "#3cff6e",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Courier New\", Courier, ui-monospace, monospace",
    "--link": "#9affb0",
    "--table-header": "#081008",
    "--table-even": "#0e140e",
    "--table-hover": "#163016",
    "--resizer": "#3cff6e",
    "--modal-bg": "#101610",
    "--on-accent": "#0b0f0b",
    "--sidebar-bg": "#081008",
    "--field-bg": "#000800",
    "--overlay": "rgba(0,0,0,0.65)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "0"
  },
  "atarigem": {
    "--bg": "#40b080",
    "--bg-alt": "#38a074",
    "--card": "#ffffff",
    "--text": "#000000",
    "--muted": "#222222",
    "--accent": "#0000aa",
    "--accent-2": "#ffffff",
    "--accent-3": "#aa0000",
    "--border": "#000000",
    "--header-bg": "#0000aa",
    "--header-hover": "#000000",
    "--header-fg": "#ffffff",
    "--success": "#006600",
    "--danger": "#aa0000",
    "--warning-bg": "#ffffcc",
    "--warning-border": "#000",
    "--chip-bg": "#0000aa",
    "--chip-text": "#ffffff",
    "--shadow": "none",
    "--radius": "0",
    "--radius-sm": "0",
    "--font": "\"Courier New\", Geneva, Tahoma, sans-serif",
    "--link": "#0000aa",
    "--table-header": "#0000aa",
    "--table-even": "#f0f0f0",
    "--table-hover": "#c8e8d8",
    "--resizer": "#000000",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#d8d8d8",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(0,0,0,0.35)",
    "--scrollbar-size": "16px",
    "--scrollbar-radius": "0"
  },
  "atlassian": {
    "--bg": "#f4f5f7",
    "--bg-alt": "#ebecf0",
    "--card": "#ffffff",
    "--text": "#172b4d",
    "--muted": "#5e6c84",
    "--accent": "#0052cc",
    "--accent-2": "#0065ff",
    "--accent-3": "#36b37e",
    "--border": "#dfe1e6",
    "--header-bg": "#172b4d",
    "--header-hover": "#0052cc",
    "--header-fg": "#ffffff",
    "--success": "#006644",
    "--danger": "#de350b",
    "--warning-bg": "#fffae6",
    "--warning-border": "#ff8b00",
    "--chip-bg": "#deebff",
    "--chip-text": "#0747a6",
    "--shadow": "0 1px 1px rgba(9,30,66,0.13), 0 0 1px rgba(9,30,66,0.13)",
    "--radius": "3px",
    "--radius-sm": "3px",
    "--font": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Noto Sans\", sans-serif",
    "--link": "#0052cc",
    "--table-header": "#f4f5f7",
    "--table-even": "#fafbfc",
    "--table-hover": "#deebff",
    "--resizer": "#0052cc",
    "--modal-bg": "#ffffff",
    "--on-accent": "#ffffff",
    "--sidebar-bg": "#fafbfc",
    "--field-bg": "#ffffff",
    "--overlay": "rgba(9,30,66,0.4)",
    "--scrollbar-size": "10px",
    "--scrollbar-radius": "3px"
  },
  "atomic": {
    "--bg": "#f6ecd4",
    "--bg-alt": "#e7dcc4",
    "--card": "#fff8e8",
    "--text": "#1b2430",
    "--muted": "#5a4e3a",
    "--accent": "#1d8a8a",
    "--accent-2": "#e4572e",
    "--accent-3": "#e2b340",
    "--border": "#1b2430",
    "--header-bg": "#1d8a8a",
    "--header-hover": "#e4572e",
    "--header-fg": "#fff8e8",
    "--success": "#1d8a8a",
    "--danger": "#b42318",
    "--warning-bg": "#fbe7b0",
    "--warning-border": "#e4572e",
    "--chip-bg": "#1d8a8a",
    "--chip-text": "#fff8e8",
    "--shadow": "0 6px 0 #1b2430",
    "--radius": "999px",
    "--radius-sm": "18px",
    "--font": "\"Trebuchet MS\", \"Century Gothic\", \"Segoe UI\", sans-serif",
    "--link": "#1d8a8a",
    "--table-header": "#1b2430",
    "--table-even": "#f8f1de",
    "--table-hover": "#fbe7b0",
    "--resizer": "#e4572e",
    "--modal-bg": "#fff8e8",
    "--on-accent": "#fff8e8",
    "--sidebar-bg": "#1b2430",
    "--field-bg": "#fff8e8",
    "--overlay": "rgba(27,36,48,0.45)",
    "--scrollbar-size": "12px",
    "--scrollbar-radius": "999px"
  }
} as const satisfies Record<WebPageStyleId, WebPageStyleSourceTokens>;
const STYLE_GUIDANCE = {
  "lcars": {
    "name": "LCARS",
    "direction": "Treat the page as a high-contrast instrument console, using black fields with amber as the primary signal and lavender or blue as secondary status.",
    "layoutCues": [
      "Organize content into asymmetrical horizontal bands and clearly separated control groups.",
      "Use concise, widely tracked labels and preserve generous uninterrupted black areas."
    ],
    "surfaceCues": [
      "Keep default panel corners square and elevation absent.",
      "Use long colored bands, scan-line texture, and selectively rounded end caps to create the distinctive console silhouette."
    ],
    "componentCues": [
      "Favor elongated controls, segmented tabs, and compact status labels.",
      "Use amber, lavender, and blue states deliberately so color remains a hierarchy cue rather than decoration."
    ]
  },
  "winxp": {
    "name": "Windows XP",
    "direction": "Build a familiar desktop-window language from saturated blue title areas, warm gray controls, Tahoma typography, and inset highlights.",
    "layoutCues": [
      "Group content into framed windows with a strong title bar and compact tool rows.",
      "Keep control alignment regular and use color to distinguish primary actions from surrounding chrome."
    ],
    "surfaceCues": [
      "Use warm gray panels, blue borders, small corner radii, and shallow cast shadows.",
      "Reserve multi-stop gradients and inset white highlights for raised controls and title bars."
    ],
    "componentCues": [
      "Style buttons like beveled desktop controls with a clear pressed state.",
      "Use dotted black focus outlines and preserve a stable control position during hover."
    ]
  },
  "windows-11-mica": {
    "name": "Windows 11 Mica",
    "direction": "Use a calm Windows desktop surface with Segoe UI Variable, cool blue accents, and translucent light layers.",
    "layoutCues": [
      "Arrange content in quiet aligned groups with comfortable gaps and a clear navigation rail.",
      "Use soft radial washes behind the main content while keeping text surfaces stable."
    ],
    "surfaceCues": [
      "Layer translucent cards and sidebar surfaces over a pale blue-gray canvas.",
      "Use fine borders, restrained shadows, and modest rounded corners rather than heavy elevation."
    ],
    "componentCues": [
      "Use compact neutral buttons with blue hover fills and a solid blue focus ring.",
      "Keep controls understated so the layered surfaces and selected state carry the hierarchy."
    ]
  },
  "glassmorphism": {
    "name": "Glassmorphism",
    "direction": "Create a dark atmospheric interface with translucent panels, cool cyan and violet light, and visible glass edges.",
    "layoutCues": [
      "Separate content into floating layers over a multi-point color wash.",
      "Use clear spacing and contrast boundaries so translucent surfaces do not merge visually."
    ],
    "surfaceCues": [
      "Use semitransparent cards, a fine pale border, and an inset highlight.",
      "Use rounded corners and deep soft shadows to distinguish foreground panels from the dark canvas."
    ],
    "componentCues": [
      "Use glassy pill controls with a slight upward hover and restrained brightness change.",
      "Use cyan focus outlines and verify text contrast against each rendered translucent background."
    ]
  },
  "neuomorphism": {
    "name": "Neumorphism",
    "direction": "Use a warm gray and sage palette with soft raised and pressed surfaces that appear molded from the same material.",
    "layoutCues": [
      "Group controls into spacious, low-contrast panels and preserve visible separation through light and shadow.",
      "Keep the overall composition quiet so relief, not color, indicates control grouping."
    ],
    "surfaceCues": [
      "Use paired light and dark diffuse shadows on the warm gray surface.",
      "Favor rounded corners, borderless panels, and inset treatment for pressed controls."
    ],
    "componentCues": [
      "Make hover and active states change the relief rather than shift the control position.",
      "Keep a distinct solid accent focus outline because soft shadows alone do not show keyboard focus."
    ]
  },
  "bootstrap-3": {
    "name": "Bootstrap 3",
    "direction": "Apply a familiar Bootstrap 3 palette with blue primary actions, neutral gray surfaces, Helvetica typography, and compact component spacing.",
    "layoutCues": [
      "Use orderly rows, modest gutters, and predictable alignment for forms, navigation, and data.",
      "Separate primary actions with blue and reserve green, amber, and red for status."
    ],
    "surfaceCues": [
      "Use white cards on pale gray, fine gray borders, four-pixel corners, and a very shallow shadow.",
      "Keep surface decoration restrained and avoid layering glossy or expressive effects onto the classic component language."
    ],
    "componentCues": [
      "Use compact bordered buttons and inputs with consistent dimensions.",
      "Keep hover changes subtle and retain a visible blue focus ring."
    ]
  },
  "y2k-early-2000s": {
    "name": "Y2K Early 2000s",
    "direction": "Lean into early-2000s gloss with sky-blue gradients, bright cyan, violet, pink, and specular white highlights.",
    "layoutCues": [
      "Use compact rounded modules and clear horizontal tool groups.",
      "Place a few star-like glints and colored light spots around the page while protecting reading areas."
    ],
    "surfaceCues": [
      "Use glossy pale-blue surfaces, inset highlights, soft blue shadows, and large rounded corners.",
      "Use gradients to give buttons and headers a raised plastic finish."
    ],
    "componentCues": [
      "Use pill-shaped glossy buttons with a cyan hover glow and violet focus ring.",
      "Use pink and violet as accents around a blue base instead of making every component equally bright."
    ]
  },
  "early-web-1990s": {
    "name": "Early Web 1990s",
    "direction": "Recreate a plain early-web page with gray browser-like surroundings, Times typography, square controls, and direct link colors.",
    "layoutCues": [
      "Use a straightforward document flow with left-aligned headings and simple stacked sections.",
      "Let visible link styling and basic rules communicate navigation without hidden interaction patterns."
    ],
    "surfaceCues": [
      "Use flat gray and white blocks with square edges and no elevation.",
      "Use the source grid texture lightly so it does not compete with text."
    ],
    "componentCues": [
      "Use native-looking outset buttons and conventional underlined links.",
      "Keep dotted keyboard focus visible and maintain clear text labels on every control."
    ]
  },
  "memphis-corporate": {
    "name": "Memphis Corporate",
    "direction": "Balance a warm corporate canvas with Memphis-inspired coral, blue, and yellow geometry, bold outlines, and playful rounded forms.",
    "layoutCues": [
      "Use a stable business content grid with scattered geometric punctuation at the margins.",
      "Keep repeated cards aligned even when their decoration uses contrasting shapes."
    ],
    "surfaceCues": [
      "Use cream surfaces, irregular rounded corners, dark outlines, and hard offset shadows.",
      "Use circles, stripes, and simple angular marks as small accent layers."
    ],
    "componentCues": [
      "Use outlined controls with expressive alternating corner radii.",
      "Give hover and active states a crisp positional response and keep the blue focus ring visible."
    ]
  },
  "flat-design": {
    "name": "Flat Design",
    "direction": "Use a clean flat palette of blue, teal, orange, and red with direct hierarchy and little surface depth.",
    "layoutCues": [
      "Build a simple grid with clear spacing and strong color blocks.",
      "Use size, alignment, and color rather than shadows to distinguish priority."
    ],
    "surfaceCues": [
      "Use solid fills, fine borders, nearly square corners, and no elevation.",
      "Keep the canvas and cards visually calm so saturated accents are easy to scan."
    ],
    "componentCues": [
      "Use simple controls with direct color changes on hover and active states.",
      "Use a solid blue focus outline and avoid adding glossy effects."
    ]
  },
  "cinematic": {
    "name": "Cinematic",
    "direction": "Frame content like a dramatic film title card with warm paper tones, dark ink, amber highlights, and serif typography.",
    "layoutCues": [
      "Use deliberate editorial spacing and a strong central or left-aligned focal column.",
      "Use dark horizontal bars and gold accents to frame, not crowd, the content."
    ],
    "surfaceCues": [
      "Use warm parchment panels, near-black framing, restrained shadows, and square corners.",
      "Keep texture and golden light subtle behind readable content."
    ],
    "componentCues": [
      "Use dark controls with fine amber borders and restrained hover fills.",
      "Preserve the explicit focus outline and use the source light, dark, and system mode overrides."
    ]
  },
  "material-design": {
    "name": "Material Design",
    "direction": "Use the original Material Design palette and Roboto with modest rounded geometry and layered elevation.",
    "layoutCues": [
      "Organize content around clear surfaces and consistent action placement.",
      "Use elevation sparingly to communicate which panels or controls sit above the canvas."
    ],
    "surfaceCues": [
      "Use white cards, pale neutral backgrounds, four-pixel corners, and compact layered shadows.",
      "Use blue as the primary accent with teal and amber for supporting emphasis."
    ],
    "componentCues": [
      "Use simple white buttons that gain a soft shadow on hover.",
      "Keep a solid blue focus ring and distinguish this classic palette from Material You tonal surfaces."
    ]
  },
  "neo-brutalism": {
    "name": "Neo-Brutalism",
    "direction": "Make the interface intentionally bold with warm yellow, vivid blue, pink, and green against heavy black outlines.",
    "layoutCues": [
      "Use a direct block grid with strong alignment and oversized labels.",
      "Allow a few saturated bars or blocks to break the canvas without weakening content order."
    ],
    "surfaceCues": [
      "Use white and cream blocks, zero-radius corners, thick dark borders, and hard offset shadows.",
      "Use color fields as graphic shapes instead of gradients or soft elevation."
    ],
    "componentCues": [
      "Use heavy bordered buttons that shift against their hard shadow on hover and press.",
      "Keep a wide blue focus outline distinct from the black component border."
    ]
  },
  "pixel-8bit": {
    "name": "Pixel 8-bit",
    "direction": "Use a dark game-screen palette with pink, cyan, and yellow signals, monospaced labels, and pixel-grid texture.",
    "layoutCues": [
      "Build a block-based grid with compact groups and clear rectangular alignment.",
      "Use scan-line and square-grid detail as a background layer rather than a text texture."
    ],
    "surfaceCues": [
      "Use square corners, crisp light borders, and hard dark pixel-like shadows.",
      "Keep surfaces flat and let the pixel grid and palette provide the era cue."
    ],
    "componentCues": [
      "Use blocky controls with strong offset shadows and discrete pressed movement.",
      "Use the yellow focus ring and keep text comfortably legible at the chosen scale."
    ]
  },
  "corporate-clean": {
    "name": "Corporate Clean",
    "direction": "Create a restrained enterprise interface from slate text, navy structure, teal actions, and clear status colors.",
    "layoutCues": [
      "Use aligned navigation and content regions with a predictable data-first grid.",
      "Keep labels, tables, and status groups compact without collapsing their spacing hierarchy."
    ],
    "surfaceCues": [
      "Use white cards over pale blue-gray surfaces with fine borders, six-pixel corners, and subtle elevation.",
      "Reserve deeper blue and teal for structure and interaction rather than background decoration."
    ],
    "componentCues": [
      "Use consistent bordered controls and quiet hover fills.",
      "Use navy for focus and preserve red, green, and amber for meaningful status."
    ]
  },
  "psychedelic-blotter": {
    "name": "Psychedelic Blotter",
    "direction": "Use an earthy paper base with vivid pink, violet, yellow, cyan, and orange stamp colors in a dense graphic composition.",
    "layoutCues": [
      "Keep page content aligned to a strong grid while placing the blotter pattern in surrounding or low-priority regions.",
      "Use short labels and repeated motifs to hold together the saturated palette."
    ],
    "surfaceCues": [
      "Use cream and tan surfaces, dark outlines, square controls, and visibly printed texture.",
      "Treat the source stamp and noise pattern as decorative motifs, not interface content."
    ],
    "componentCues": [
      "Use hard-edged accent controls and a dotted violet focus ring.",
      "Make active movement explicit and keep critical text on a stable solid surface."
    ]
  },
  "swiss-modernist": {
    "name": "Swiss Modernist",
    "direction": "Use a strict paper grid, black typography, vermilion accents, and disciplined geometric hierarchy.",
    "layoutCues": [
      "Align content to a visible modular grid with consistent baselines and strong left edges.",
      "Use the red rail and sparse color fields to mark hierarchy rather than ornamenting every region."
    ],
    "surfaceCues": [
      "Use flat paper surfaces, square corners, thin black borders, and no shadow.",
      "Allow repeated fine grid lines to support alignment while leaving generous blank space."
    ],
    "componentCues": [
      "Use crisp rectangular controls with decisive black and red hover changes.",
      "Use a solid vermilion focus outline and keep labels typographically clear."
    ]
  },
  "windows-31-program-manager": {
    "name": "Windows 3.1 Program Manager",
    "direction": "Use the gray, navy, and plum desktop palette with MS Sans Serif and sharp beveled window controls.",
    "layoutCues": [
      "Arrange content in compact rectangular windows with strong title bars and ordered icon-like groups.",
      "Use consistent control spacing and a clear foreground/background frame."
    ],
    "surfaceCues": [
      "Use gray face panels, black edges, zero-radius corners, and classic inset or raised borders.",
      "Keep shadow absent and use the navy title region as the strongest structural accent."
    ],
    "componentCues": [
      "Use beveled controls with a dotted inset focus outline.",
      "Make the active state move only slightly and preserve clear pressed feedback."
    ]
  },
  "ibm-pc-monochrome-terminal": {
    "name": "IBM PC Monochrome Terminal",
    "direction": "Use the source green phosphor palette and Lucida Console to evoke a monochrome terminal without adding unsupported hardware details.",
    "layoutCues": [
      "Use column-like text groups, short labels, and a dark green hierarchy on the pale screen surface.",
      "Use scan lines and a restrained vignette as surface effects, not as text decoration."
    ],
    "surfaceCues": [
      "Use square, flat terminal panels with green borders and no elevation.",
      "Preserve the source screen and phosphor tokens so light and dark treatment remain explicit."
    ],
    "componentCues": [
      "Use transparent outlined controls that invert to phosphor on hover.",
      "Use a dotted bright-phosphor focus ring and crisp pressed movement."
    ]
  },
  "web2-glossy": {
    "name": "Web 2.0 Glossy",
    "direction": "Use a bright blue Web 2.0 palette with glossy gradients, orange highlights, green status, and rounded forms.",
    "layoutCues": [
      "Use clear toolbar rows and modular cards with a cheerful but orderly rhythm.",
      "Keep specular background highlights near the edges and preserve calm reading zones."
    ],
    "surfaceCues": [
      "Use pale-blue surfaces, white gleams, soft blue shadows, and rounded corners.",
      "Give primary controls a vertically graded, polished finish rather than a flat fill."
    ],
    "componentCues": [
      "Use glossy raised buttons that lift slightly on hover and depress on press.",
      "Use the orange focus ring as a clear state cue."
    ]
  },
  "material-you": {
    "name": "Material You",
    "direction": "Use Material You tonal purple, lavender, muted rose, and warm neutrals with pill-like shape language.",
    "layoutCues": [
      "Organize content on softly grouped surfaces with clear tonal separation.",
      "Use rounded controls consistently and reserve the strongest tone for the primary action."
    ],
    "surfaceCues": [
      "Use pale tonal cards, lavender surfaces, twenty-pixel radii, and restrained elevation.",
      "Keep borders subtle so tonal surfaces carry most grouping cues."
    ],
    "componentCues": [
      "Use borderless tonal buttons with a clear lavender hover state.",
      "Use the explicit purple focus outline and do not merge this palette with Google Modern dynamic theming."
    ]
  },
  "skeuomorphism": {
    "name": "Skeuomorphism",
    "direction": "Use warm brown, parchment, and olive with tactile texture, raised highlights, and inset control edges.",
    "layoutCues": [
      "Group related controls into clearly framed panels with physical depth cues.",
      "Keep content alignment orderly so texture does not make the page feel noisy."
    ],
    "surfaceCues": [
      "Use subtle repeating grain, warm layered fills, and paired inset and cast shadows.",
      "Use moderate corner rounding and visible border edges to distinguish controls from panels."
    ],
    "componentCues": [
      "Use raised buttons with an inset top highlight and a small downward press response.",
      "Keep a brown focus outline visible against the textured warm surfaces."
    ]
  },
  "fluent-design": {
    "name": "Fluent Design",
    "direction": "Use a neutral Windows interface with Segoe UI, a clear blue accent, translucent surface hints, and precise square geometry.",
    "layoutCues": [
      "Keep navigation and content aligned in restrained, consistent regions.",
      "Use subtle color washes behind the surface and let blue mark the active path."
    ],
    "surfaceCues": [
      "Use near-white panels with a faint translucent feel, fine borders, and minimal shadow.",
      "Keep corners square and separate depth through surface tone rather than large radius."
    ],
    "componentCues": [
      "Use rectangular buttons with a neutral hover fill and solid blue focus outline.",
      "Preserve Fluent Design as its own source entry, separate from Microsoft Fluent 2 vendor data."
    ]
  },
  "soft-ui": {
    "name": "Soft UI",
    "direction": "Use an airy system interface with soft gray surfaces, blue and violet actions, and low-contrast rounded relief.",
    "layoutCues": [
      "Keep content spacious and align related controls into calm, readable groups.",
      "Use subtle shadow direction consistently so panels feel related rather than floating randomly."
    ],
    "surfaceCues": [
      "Use white cards over a pale gray canvas, soft shadows, and fourteen-pixel corners.",
      "Avoid heavy borders and retain enough contrast between the card and its background."
    ],
    "componentCues": [
      "Use borderless controls with gentle surface changes and a slight scale-down press state.",
      "Keep the blue focus ring visible against the soft elevation."
    ]
  },
  "brutalist-web": {
    "name": "Brutalist Web",
    "direction": "Use direct black type on vivid yellow and white with blue and red as blunt signals.",
    "layoutCues": [
      "Use a plain document flow with obvious hierarchy and high-impact text blocks.",
      "Avoid decorative alignment tricks; let strong spacing and the grid carry structure."
    ],
    "surfaceCues": [
      "Use square white blocks, heavy black borders, and no shadows or gradients.",
      "Allow the yellow canvas and direct color fields to remain visibly unpolished."
    ],
    "componentCues": [
      "Use thick rectangular controls with hard color inversion on hover.",
      "Retain the strong blue keyboard focus outline and avoid hiding native cues."
    ]
  },
  "retro-futurism": {
    "name": "Retro-Futurism",
    "direction": "Combine parchment neutrals with dark ink, burnt orange, teal, and a technical display type mood.",
    "layoutCues": [
      "Use precise angular alignment with sparse geometric lines and large negative space.",
      "Keep the content grid orderly and use color blocks as measured signal accents."
    ],
    "surfaceCues": [
      "Use flat warm paper panels, square corners, and no elevation.",
      "Use fine diagonal line texture and occasional radial light as restrained framing."
    ],
    "componentCues": [
      "Use outlined rectangular controls with a clear mustard hover fill.",
      "Use a teal focus ring and avoid gratuitous motion."
    ]
  },
  "hand-drawn": {
    "name": "Hand-Drawn",
    "direction": "Use parchment, rust, teal, and indigo with handwritten typography and an imperfect inked edge.",
    "layoutCues": [
      "Arrange content in loose but readable groups that retain an underlying alignment.",
      "Use sketch-like accents around margins and keep text regions visually quiet."
    ],
    "surfaceCues": [
      "Use fine noise texture, uneven rounded corners, and a short ink-like offset shadow.",
      "Avoid perfectly repeated geometry when a slight hand-drawn variation helps the visual language."
    ],
    "componentCues": [
      "Use warm paper controls with dotted indigo focus and a small expressive hover rotation.",
      "Keep active movement and focus visually distinct."
    ]
  },
  "isometric": {
    "name": "Isometric",
    "direction": "Use a pale architectural canvas with blue, teal, and coral accents plus hard-edged depth cues.",
    "layoutCues": [
      "Arrange cards and controls in stacked planes with consistent spacing and alignment.",
      "Use diagonal background marks and foreground layers to suggest an isometric scene without tilting text."
    ],
    "surfaceCues": [
      "Use clean white cards with outlined edges and offset geometric shadows.",
      "Keep the palette cool and let hard shadows create the sense of depth."
    ],
    "componentCues": [
      "Use compact outlined controls with a small lifted hover and a larger pressed offset.",
      "Use teal focus outlines and keep all content readable in a flat orientation."
    ]
  },
  "neon-noir": {
    "name": "Neon Noir",
    "direction": "Use dark plum surfaces with bright mint, magenta, and cyan light against a subdued low-light canvas.",
    "layoutCues": [
      "Set clear foreground panels against the dark base and keep glowing accents selective.",
      "Use colored light blooms at the edges rather than behind dense text."
    ],
    "surfaceCues": [
      "Use near-black violet panels, squared borders, and restrained neon glow.",
      "Avoid broad bright fills that would wash out the dark hierarchy."
    ],
    "componentCues": [
      "Use transparent outlined controls that fill with a small mint glow on hover.",
      "Use cyan focus and keep selected states distinct from decorative bloom."
    ]
  },
  "androidmaterial": {
    "name": "Android Material",
    "direction": "Use the classic Android Material indigo, pink, teal, and neutral palette with compact Roboto controls.",
    "layoutCues": [
      "Group content on clear app surfaces with consistent component spacing.",
      "Use indigo for primary structure and pink or teal for secondary signals."
    ],
    "surfaceCues": [
      "Use white cards, pale gray canvases, two-pixel corners, and modest elevation.",
      "Keep surface treatment simple so state color and spacing do the work."
    ],
    "componentCues": [
      "Use borderless Material-like buttons with a slight hover lift and shadow.",
      "Use a pink focus outline and retain a separate entry from original Material Design."
    ]
  },
  "antidesign": {
    "name": "Anti-Design",
    "direction": "Use intentionally clashing yellow, magenta, electric blue, lime, and Impact-like display typography.",
    "layoutCues": [
      "Use assertive size and color changes while keeping essential actions in a predictable order.",
      "Use the source grid pattern behind content and protect the text reading area."
    ],
    "surfaceCues": [
      "Use white panels with hard black borders, square corners, and offset black shadows.",
      "Favor loud flat color fields over gradients or soft elevation."
    ],
    "componentCues": [
      "Use oversized block controls that shift decisively on hover and press.",
      "Keep a strong blue focus outline visible among the saturated colors."
    ]
  },
  "aol": {
    "name": "AOL",
    "direction": "Use gray desktop chrome, navy navigation, Tahoma text, and classic beveled controls.",
    "layoutCues": [
      "Use compact rectangular regions with a clear navigation bar and simple content flow.",
      "Keep link and action placement obvious and consistent."
    ],
    "surfaceCues": [
      "Use gray panels, square corners, and paired raised or inset edges.",
      "Avoid soft shadows and modern translucent layers."
    ],
    "componentCues": [
      "Use outset buttons with neutral hover fills and a dotted inset focus outline.",
      "Use navy and gold as distinct structure and status accents."
    ]
  },
  "aperture": {
    "name": "Aperture",
    "direction": "Use a dark charcoal workspace with blue and green accents, restrained highlights, and a technical modern feel.",
    "layoutCues": [
      "Group dense content into clear dark panels with subtle separation.",
      "Use blue for navigation and green for positive or active status."
    ],
    "surfaceCues": [
      "Use charcoal cards, thin gray borders, four-pixel corners, and modest layered shadow.",
      "Use a faint top highlight rather than large gradients or bright ornament."
    ],
    "componentCues": [
      "Use dark gradient controls with a subtle lighter hover surface.",
      "Keep the blue focus outline crisp and visible over dark panels."
    ]
  },
  "aqua": {
    "name": "Aqua",
    "direction": "Use cool blue-gray surfaces, translucent white cards, Lucida Grande, and polished horizontal highlights.",
    "layoutCues": [
      "Build clear panel groups with rounded navigation and consistent spacing.",
      "Use pale highlights near the top edges and keep the interface airy."
    ],
    "surfaceCues": [
      "Use translucent white panels, layered blue shadows, and twelve-pixel radii.",
      "Use the repeating horizontal highlight pattern to suggest a polished surface."
    ],
    "componentCues": [
      "Use rounded bordered controls with a brighter hover and slight press movement.",
      "Keep the blue focus ring visible over both pale and translucent surfaces."
    ]
  },
  "artdeco": {
    "name": "Art Deco",
    "direction": "Use black, gold, evergreen, and wine with geometric line work and formal display typography.",
    "layoutCues": [
      "Use centered or strongly symmetrical groupings with deliberate spacing.",
      "Apply repeating vertical lines and gold rules as framing around content."
    ],
    "surfaceCues": [
      "Use near-black panels, square corners, and thin gold outlines.",
      "Keep shadows minimal and use geometric border detail instead of rounded depth."
    ],
    "componentCues": [
      "Use transparent outlined controls that fill with gold on hover.",
      "Use a pale warm focus outline and keep decorative lines separate from control boundaries."
    ]
  },
  "artnouveau": {
    "name": "Art Nouveau",
    "direction": "Use cream, sage, gold, and wine with an organic, flowing shape language and serif typography.",
    "layoutCues": [
      "Use a graceful editorial flow with soft radial accents around the page perimeter.",
      "Keep content hierarchy steady while allowing organic curve motifs to soften section boundaries."
    ],
    "surfaceCues": [
      "Use warm cream panels, leafy sage accents, and softly irregular rounded corners.",
      "Use gentle shadows and translucent color blooms rather than hard geometry."
    ],
    "componentCues": [
      "Use rounded outlined controls with a pale green hover fill.",
      "Use a wine focus ring and keep ornament from obscuring control states."
    ]
  },
  "artsandcrafts": {
    "name": "Arts and Crafts",
    "direction": "Use parchment, forest olive, and dark umber with serif typography and visible craft texture.",
    "layoutCues": [
      "Use orderly content groups with decorative woven texture kept to low-priority surfaces.",
      "Use strong section borders and a calm paper ground to organize information."
    ],
    "surfaceCues": [
      "Use diagonal grain, double borders, square corners, and a carved inset line.",
      "Use warm paper and muted olive rather than polished gradients."
    ],
    "componentCues": [
      "Use sturdy outlined controls with paper fills and simple hover changes.",
      "Keep the solid green focus ring distinct from the dark brown component border."
    ]
  },
  "asciiart": {
    "name": "ASCII Art",
    "direction": "Use a black-green terminal palette, monospaced text, square borders, and restrained scan-line texture.",
    "layoutCues": [
      "Use column-like content groups and repeatable text alignment.",
      "Keep the terminal canvas dark and reserve bright green for key data and active actions."
    ],
    "surfaceCues": [
      "Use flat black-green panels with phosphor-like text and no elevation.",
      "Use thin repeating scan lines at low opacity to preserve text clarity."
    ],
    "componentCues": [
      "Use transparent green-outlined controls that fill on hover.",
      "Use a yellow focus outline and simple immediate state changes."
    ]
  },
  "atarigem": {
    "name": "Atari GEM",
    "direction": "Use a teal desktop ground, black grid texture, blue and white structure, and compact monospaced labels.",
    "layoutCues": [
      "Arrange content into compact desktop-like windows with regular spacing.",
      "Use the teal field and dark crosshatch as background structure, not as dense foreground texture."
    ],
    "surfaceCues": [
      "Use white and gray window panels, square corners, and visibly beveled black edges.",
      "Keep elevation absent and use the source grid and title bars for separation."
    ],
    "componentCues": [
      "Use classic raised controls with blue active surfaces and dotted focus.",
      "Keep controls compact and text labels explicit."
    ]
  },
  "atlassian": {
    "name": "Atlassian",
    "direction": "Use a cool project-workspace palette with navy structure, blue actions, green success, and compact interface geometry.",
    "layoutCues": [
      "Use a clear navigation rail and tidy task or data regions with consistent alignment.",
      "Use blue for the main action and pale blue fills for selected or hovered items."
    ],
    "surfaceCues": [
      "Use white cards on pale gray surfaces, three-pixel corners, and very subtle shadows.",
      "Keep borders fine and avoid decorative texture."
    ],
    "componentCues": [
      "Use compact bordered buttons and inputs with a clear blue focus ring.",
      "Use green and red only for status and make the active state easy to scan."
    ]
  },
  "atomic": {
    "name": "Atomic",
    "direction": "Use a warm cream canvas with teal, orange, and mustard geometry, dark ink, and playful rounded controls.",
    "layoutCues": [
      "Use a structured card grid with small geometric bursts placed around the edges.",
      "Group controls tightly and use repeated color roles to keep the composition coherent."
    ],
    "surfaceCues": [
      "Use cream and tan panels, pill-shaped forms, and hard dark offset shadows.",
      "Use circular and ring motifs as accents rather than repeating them behind text."
    ],
    "componentCues": [
      "Use rounded outlined controls with clear mustard active fills.",
      "Use teal focus outlines and preserve the distinction between interaction color and decoration."
    ]
  }
} as const satisfies Record<WebPageStyleId, WebPageStyleGuidance & { readonly name: string }>;
const INTERACTION_EVIDENCE = {
  "lcars": {
    "hover": [
      "transform: none",
      "filter: brightness(1.12)"
    ],
    "active": [
      "transform: none",
      "filter: brightness(0.88)"
    ],
    "focus": [
      "outline: 3px solid #cc99ff",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: filter 120ms linear, opacity 120ms linear"
    ]
  },
  "winxp": {
    "hover": [
      "transform: none",
      "background: linear-gradient(180deg, #fff, #c6dffe)",
      "border-color: #0054e3"
    ],
    "active": [
      "transform: none",
      "background: #d4d0c8",
      "box-shadow: inset 1px 1px 2px rgba(0,0,0,0.25)"
    ],
    "focus": [
      "outline: 1px dotted #000",
      "outline-offset: -4px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "windows-11-mica": {
    "hover": [
      "transform: none",
      "background: rgba(0, 95, 184, 0.08)",
      "border-color: rgba(0, 95, 184, 0.28)"
    ],
    "active": [
      "transform: none",
      "background: rgba(0, 95, 184, 0.16)"
    ],
    "focus": [
      "outline: 2px solid #005fb8",
      "outline-offset: 2px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "glassmorphism": {
    "hover": [
      "transform: translateY(-1px)",
      "filter: brightness(1.06)"
    ],
    "active": [
      "transform: translateY(0)"
    ],
    "focus": [
      "outline: 2px solid #7dd3fc",
      "outline-offset: 3px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "neuomorphism": {
    "hover": [
      "filter: none",
      "transform: none",
      "box-shadow: 8px 8px 14px var(--neo-lo), -8px -8px 14px var(--neo-hi)"
    ],
    "active": [
      "transform: none",
      "box-shadow: inset 6px 6px 12px var(--neo-lo), inset -6px -6px 12px var(--neo-hi)"
    ],
    "focus": [
      "outline: 2px solid var(--accent)",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: box-shadow 0.16s ease, transform 0.16s ease",
      "transition: none"
    ]
  },
  "bootstrap-3": {
    "hover": [
      "filter: none",
      "transform: none",
      "border-color: #adadad"
    ],
    "active": [
      "transform: none",
      "background-color: #e6e6e6",
      "box-shadow: inset 0 3px 5px rgba(0,0,0,0.125)"
    ],
    "focus": [
      "outline: 5px auto -webkit-focus-ring-color",
      "outline: 3px solid rgba(51,122,183,0.55)",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "y2k-early-2000s": {
    "hover": [
      "filter: brightness(1.05)",
      "transform: none",
      "box-shadow: inset 0 1px 0 #fff, 0 0 10px rgba(0,183,255,0.45)"
    ],
    "active": [
      "transform: translateY(1px)",
      "box-shadow: inset 0 2px 4px rgba(20,50,90,0.25)"
    ],
    "focus": [
      "outline: 2px solid #7c4dff",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "early-web-1990s": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #d4d4d4"
    ],
    "active": [
      "transform: none",
      "background: #b8b8b8"
    ],
    "focus": [
      "outline: 1px dotted #000",
      "outline-offset: 1px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "memphis-corporate": {
    "hover": [
      "transform: translate(-1px,-1px)",
      "filter: none",
      "box-shadow: 5px 5px 0 #1a1a1a",
      "background: #e2b007"
    ],
    "active": [
      "transform: translate(2px,2px)",
      "box-shadow: 1px 1px 0 #1a1a1a"
    ],
    "focus": [
      "outline: 3px solid #2d5be3",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "flat-design": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #95a5a6"
    ],
    "active": [
      "transform: none",
      "background: #7f8c8d"
    ],
    "focus": [
      "outline: 3px solid #3498db",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "cinematic": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #c9a227",
      "color: #0b0b0d"
    ],
    "active": [
      "transform: none",
      "background: #7f1d1d",
      "color: #f3efe6",
      "border-color: #7f1d1d"
    ],
    "focus": [
      "outline: 2px solid #e8c547",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "material-design": {
    "hover": [
      "filter: none",
      "transform: none",
      "box-shadow: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)",
      "background: #f5f5f5"
    ],
    "active": [
      "transform: none",
      "box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
      "background: rgba(25,118,210,0.12)"
    ],
    "focus": [
      "outline: 2px solid #1976d2",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: box-shadow 0.16s ease, background 0.16s ease",
      "transition: none"
    ]
  },
  "neo-brutalism": {
    "hover": [
      "filter: none",
      "transform: translate(-1px,-1px)",
      "box-shadow: 5px 5px 0 #111",
      "background: #ffe600"
    ],
    "active": [
      "transform: translate(3px,3px)",
      "box-shadow: 1px 1px 0 #111"
    ],
    "focus": [
      "outline: 3px solid #3d5afe",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "pixel-8bit": {
    "hover": [
      "transform: translate(-2px, -2px)",
      "box-shadow: 6px 6px 0 #0d0e16"
    ],
    "active": [
      "transform: translate(4px, 4px)",
      "box-shadow: 0 0 0 #0d0e16"
    ],
    "focus": [
      "outline: 3px solid #fee761",
      "outline-offset: 2px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "corporate-clean": {
    "hover": [
      "transform: none",
      "background: #e8f2f1",
      "border-color: #0b7a75"
    ],
    "active": [
      "transform: none",
      "background: #d5ebe8"
    ],
    "focus": [
      "outline: 3px solid #0f4c81",
      "outline-offset: 2px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "psychedelic-blotter": {
    "hover": [
      "transform: translate(-1px,-1px)",
      "box-shadow: 4px 4px 0 #14110c",
      "filter: none"
    ],
    "active": [
      "transform: translate(2px,2px)",
      "box-shadow: 1px 1px 0 #14110c"
    ],
    "focus": [
      "outline: 3px dotted #6b00b8",
      "outline-offset: 3px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "swiss-modernist": {
    "hover": [
      "transform: none",
      "background: #111",
      "color: #f3efe6"
    ],
    "active": [
      "transform: none",
      "background: #e30613",
      "color: #fff",
      "border-color: #e30613"
    ],
    "focus": [
      "outline: 2px solid #e30613",
      "outline-offset: 3px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "windows-31-program-manager": {
    "hover": [
      "transform: none",
      "background: #d4d4d4"
    ],
    "active": [
      "transform: translate(1px, 1px)",
      "box-shadow: var(--win31-inset)"
    ],
    "focus": [
      "outline: 1px dotted #000",
      "outline-offset: -4px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "ibm-pc-monochrome-terminal": {
    "hover": [
      "transform: none",
      "background: var(--phos)",
      "color: var(--screen)"
    ],
    "active": [
      "transform: translate(1px, 1px)",
      "background: var(--phos-bright)",
      "color: var(--screen)"
    ],
    "focus": [
      "outline: 2px dotted var(--phos-bright)",
      "outline-offset: 2px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "web2-glossy": {
    "hover": [
      "transform: translateY(-1px)",
      "filter: brightness(1.06)"
    ],
    "active": [
      "transform: translateY(2px)",
      "box-shadow: 0 1px 0 #0d4a8c, inset 0 2px 3px rgba(0,0,0,0.25)"
    ],
    "focus": [
      "outline: 3px solid #f4a261",
      "outline-offset: 2px"
    ],
    "motion": [
      "inherits shared transition: transform 0.1s; box-shadow 0.1s"
    ]
  },
  "material-you": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #d0bcff"
    ],
    "active": [
      "transform: none",
      "background: rgba(103,80,164,0.16)"
    ],
    "focus": [
      "outline: 3px solid #6750a4",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "skeuomorphism": {
    "hover": [
      "filter: brightness(1.04)",
      "transform: none"
    ],
    "active": [
      "transform: translateY(1px)",
      "box-shadow: inset 0 2px 4px rgba(40,24,10,0.35)"
    ],
    "focus": [
      "outline: 2px solid #7a4a22",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "fluent-design": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #e6e6e6",
      "box-shadow: inset 0 0 0 1px #0078d4"
    ],
    "active": [
      "transform: none",
      "background: #d0d0d0"
    ],
    "focus": [
      "outline: 2px solid #0078d4",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "soft-ui": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #f2f2f7"
    ],
    "active": [
      "transform: scale(0.98)",
      "background: #e5e5ea"
    ],
    "focus": [
      "outline: 3px solid rgba(0,122,255,0.45)",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "brutalist-web": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #000",
      "color: #ffff00"
    ],
    "active": [
      "transform: none",
      "background: #0000ff",
      "color: #fff"
    ],
    "focus": [
      "outline: 4px solid #0000ff",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "retro-futurism": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #f2c14e"
    ],
    "active": [
      "transform: none",
      "background: #e4572e",
      "color: #fff8e8",
      "border-color: #e4572e"
    ],
    "focus": [
      "outline: 3px solid #1d8a8a",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "hand-drawn": {
    "hover": [
      "filter: none",
      "transform: rotate(-1deg)",
      "background: #f8e3b0"
    ],
    "active": [
      "transform: translate(1px,2px)",
      "box-shadow: 1px 1px 0 #2b2416"
    ],
    "focus": [
      "outline: 3px dotted #4a3f9b",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "isometric": {
    "hover": [
      "filter: none",
      "transform: translate(-1px,-1px)",
      "box-shadow: 5px 7px 0 #1b2433",
      "background: #e3e9ff"
    ],
    "active": [
      "transform: translate(3px,4px)",
      "box-shadow: 1px 2px 0 #1b2433"
    ],
    "focus": [
      "outline: 3px solid #00bfa5",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "neon-noir": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: rgba(57,255,180,0.12)",
      "box-shadow: 0 0 12px rgba(57,255,180,0.35)"
    ],
    "active": [
      "transform: none",
      "background: #39ffb4",
      "color: #0b0a10"
    ],
    "focus": [
      "outline: 2px solid #5ce1ff",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "androidmaterial": {
    "hover": [
      "filter: none",
      "transform: translateY(-1px)",
      "box-shadow: 0 3px 8px rgba(0,0,0,0.18)"
    ],
    "active": [
      "transform: translateY(0)",
      "box-shadow: 0 1px 2px rgba(0,0,0,0.2)"
    ],
    "focus": [
      "outline: 2px solid #ff4081",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "antidesign": {
    "hover": [
      "filter: none",
      "transform: translate(-2px,-2px)",
      "background: #00ff66",
      "box-shadow: 7px 7px 0 #111"
    ],
    "active": [
      "transform: translate(3px,3px)",
      "box-shadow: 1px 1px 0 #111"
    ],
    "focus": [
      "outline: 4px solid #2200ff",
      "outline-offset: 4px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "aol": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #d4d4d4"
    ],
    "active": [
      "transform: none"
    ],
    "focus": [
      "outline: 1px dotted #000",
      "outline-offset: -4px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "aperture": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: linear-gradient(#45484c, #323436)"
    ],
    "active": [
      "transform: none",
      "background: #1b1c1e",
      "box-shadow: inset 0 2px 4px rgba(0,0,0,0.4)"
    ],
    "focus": [
      "outline: 2px solid #4ea1ff",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "aqua": {
    "hover": [
      "filter: brightness(1.05)",
      "transform: none"
    ],
    "active": [
      "transform: translateY(1px)",
      "box-shadow: inset 0 2px 4px rgba(20,40,70,0.28)"
    ],
    "focus": [
      "outline: 3px solid rgba(26,116,232,0.55)",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "artdeco": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #d4af37",
      "color: #0f0d0a"
    ],
    "active": [
      "transform: none",
      "background: #f4ead0",
      "color: #0f0d0a"
    ],
    "focus": [
      "outline: 2px solid #f4ead0",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "artnouveau": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #e4eed8"
    ],
    "active": [
      "transform: none",
      "background: #6b7f5a",
      "color: #fff8e8"
    ],
    "focus": [
      "outline: 3px solid #7b3f5a",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "artsandcrafts": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #e0d0b0"
    ],
    "active": [
      "transform: none",
      "box-shadow: inset 0 2px 4px rgba(42,33,24,0.25)"
    ],
    "focus": [
      "outline: 3px solid #4a5c32",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "asciiart": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #3cff6e",
      "color: #0b0f0b"
    ],
    "active": [
      "transform: none",
      "background: #9affb0",
      "color: #0b0f0b"
    ],
    "focus": [
      "outline: 2px solid #ffe66d",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "atarigem": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #fff"
    ],
    "active": [
      "transform: none",
      "box-shadow: inset 1px 1px 0 #808080, inset -1px -1px 0 #fff"
    ],
    "focus": [
      "outline: 2px dotted #000",
      "outline-offset: -4px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "atlassian": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #ebecf0"
    ],
    "active": [
      "transform: none",
      "background: #dfe1e6"
    ],
    "focus": [
      "outline: 2px solid #4c9aff",
      "outline-offset: 2px"
    ],
    "motion": [
      "transition: none"
    ]
  },
  "atomic": {
    "hover": [
      "filter: none",
      "transform: none",
      "background: #e2b340"
    ],
    "active": [
      "transform: none",
      "background: #e4572e",
      "color: #fff8e8",
      "border-color: #e4572e"
    ],
    "focus": [
      "outline: 3px solid #1d8a8a",
      "outline-offset: 3px"
    ],
    "motion": [
      "transition: none"
    ]
  }
} as const satisfies Record<WebPageStyleId, WebPageStyle['interaction']>;
const MODE_OVERRIDES = {
  "lcars": [
    "light",
    "dark",
    "system",
    "large"
  ],
  "winxp": [
    "dark",
    "system"
  ],
  "windows-11-mica": [
    "dark"
  ],
  "glassmorphism": [
    "light"
  ],
  "neuomorphism": [
    "dark",
    "system"
  ],
  "bootstrap-3": [
    "dark",
    "system"
  ],
  "y2k-early-2000s": [
    "dark",
    "system"
  ],
  "early-web-1990s": [
    "dark",
    "system"
  ],
  "memphis-corporate": [
    "dark",
    "system"
  ],
  "flat-design": [
    "dark",
    "system"
  ],
  "cinematic": [
    "dark",
    "light",
    "system"
  ],
  "material-design": [
    "dark",
    "system"
  ],
  "neo-brutalism": [
    "dark",
    "system"
  ],
  "pixel-8bit": [
    "light"
  ],
  "corporate-clean": [
    "dark"
  ],
  "psychedelic-blotter": [
    "dark",
    "system"
  ],
  "swiss-modernist": [
    "dark",
    "system"
  ],
  "windows-31-program-manager": [
    "dark",
    "system"
  ],
  "ibm-pc-monochrome-terminal": [
    "dark",
    "system",
    "light"
  ],
  "web2-glossy": [
    "dark"
  ],
  "material-you": [
    "dark",
    "system"
  ],
  "skeuomorphism": [
    "dark",
    "system"
  ],
  "fluent-design": [
    "dark",
    "system"
  ],
  "soft-ui": [
    "dark",
    "system"
  ],
  "brutalist-web": [
    "dark",
    "system"
  ],
  "retro-futurism": [
    "dark",
    "system"
  ],
  "hand-drawn": [
    "dark",
    "system"
  ],
  "isometric": [
    "dark",
    "system"
  ],
  "neon-noir": [
    "dark",
    "light",
    "system"
  ],
  "androidmaterial": [
    "dark",
    "system"
  ],
  "antidesign": [
    "dark",
    "system"
  ],
  "aol": [
    "dark",
    "system"
  ],
  "aperture": [
    "dark",
    "light",
    "system"
  ],
  "aqua": [
    "dark",
    "system"
  ],
  "artdeco": [
    "dark",
    "light",
    "system"
  ],
  "artnouveau": [
    "dark",
    "system"
  ],
  "artsandcrafts": [
    "dark",
    "system"
  ],
  "asciiart": [
    "dark",
    "light",
    "system"
  ],
  "atarigem": [
    "dark",
    "system"
  ],
  "atlassian": [
    "dark",
    "system"
  ],
  "atomic": [
    "dark",
    "system"
  ]
} as const satisfies Record<WebPageStyleId, readonly WebPageStyleMode[]>;

const TYPOGRAPHY_OVERRIDES: Partial<Record<WebPageStyleId, { readonly letterSpacing: string }>> = {
  lcars: { letterSpacing: '0.04em' }
};

export const WEB_PAGE_STYLE_MODE_GUIDANCE = Object.freeze([
  'The source defines light, dark, system, large, and minimized modes. System mode follows the operating system dark preference.',
  'Dark and system modes use shared dark surfaces and text unless a matching theme-specific mode rule overrides those tokens. Each entry lists explicit theme mode overrides.',
  'Large mode scales font size by 1.35 and density by 1.4. Minimized mode scales font size by 0.88 and density by 0.65, reduces corner radii, and removes shadows.',
  'Reduced-motion rules remove transitions from the application shell, side navigation, and cards. Preserve reduced-motion preferences in any consuming page.',
  'Source palette values are not contrast measurements. Measure rendered text, control, focus, and state pairs against the consuming product target.'
] as const);

export const WEB_PAGE_STYLES: readonly WebPageStyle[] = Object.freeze(
  WEB_PAGE_STYLE_IDS.map((id) => {
    const sourceTokens = Object.freeze({ ...SOURCE_TOKENS[id] });
    const { name, ...guidance } = STYLE_GUIDANCE[id];
    const interaction = INTERACTION_EVIDENCE[id];
    return Object.freeze({
      id,
      name,
      sourceTokens,
      typography: Object.freeze({
        fontFamily: sourceTokens['--font'],
        ...(TYPOGRAPHY_OVERRIDES[id] || {})
      }),
      guidance: Object.freeze({
        ...guidance,
        layoutCues: Object.freeze([...guidance.layoutCues]) as WebPageStyleGuidance['layoutCues'],
        surfaceCues: Object.freeze([...guidance.surfaceCues]) as WebPageStyleGuidance['surfaceCues'],
        componentCues: Object.freeze([...guidance.componentCues]) as WebPageStyleGuidance['componentCues']
      }),
      interaction: Object.freeze({
        hover: Object.freeze([...interaction.hover]),
        active: Object.freeze([...interaction.active]),
        focus: Object.freeze([...interaction.focus]),
        motion: Object.freeze([...interaction.motion])
      }),
      modeOverrides: Object.freeze([...MODE_OVERRIDES[id]])
    });
  })
);

const STYLES_BY_ID = new Map<string, WebPageStyle>(WEB_PAGE_STYLES.map((style) => [style.id, style]));

/** Returns a frozen, source-ordered list of all supported web-page styles. */
export function getAllWebPageStyles(): readonly WebPageStyle[] {
  return WEB_PAGE_STYLES;
}

/**
 * Finds a web-page style by canonical ID, ignoring letter case.
 * Invalid or unknown values return undefined and never invoke vendor fallback.
 */
export function getWebPageStyle(styleId: unknown): WebPageStyle | undefined {
  if (typeof styleId !== 'string') return undefined;
  return STYLES_BY_ID.get(styleId.toLowerCase());
}

/** Selects one catalog entry by ID. Unknown IDs return undefined without fallback. */
export function selectWebPageStyle(styleId: unknown): WebPageStyle | undefined {
  return getWebPageStyle(styleId);
}
