import {
  getAllWebPageStyles,
  getWebPageStyle,
  selectWebPageStyle,
  WEB_PAGE_STYLE_IDS,
  WEB_PAGE_STYLE_MODE_GUIDANCE,
  WEB_PAGE_STYLE_SOURCE,
  WEB_PAGE_STYLES
} from '../domains/web-page-styles/web-page-style-catalog';
import {
  getAllVendorStyles,
  getVendorStyle,
  selectVendorStyle
} from '../style-selector';
import { AMAZON_CLOUDSCAPE } from '../domains/web-page-styles/amazon-cloudscape';
import { GOOGLE_MODERN } from '../domains/web-page-styles/google-modern';
import { MICROSOFT_FLUENT } from '../domains/web-page-styles/microsoft-fluent';

const EXPECTED_PROVIDER_HUB_IDS = [
  'lcars',
  'winxp',
  'windows-11-mica',
  'glassmorphism',
  'neuomorphism',
  'bootstrap-3',
  'y2k-early-2000s',
  'early-web-1990s',
  'memphis-corporate',
  'flat-design',
  'cinematic',
  'material-design',
  'neo-brutalism',
  'pixel-8bit',
  'corporate-clean',
  'psychedelic-blotter',
  'swiss-modernist',
  'windows-31-program-manager',
  'ibm-pc-monochrome-terminal',
  'web2-glossy',
  'material-you',
  'skeuomorphism',
  'fluent-design',
  'soft-ui',
  'brutalist-web',
  'retro-futurism',
  'hand-drawn',
  'isometric',
  'neon-noir',
  'androidmaterial',
  'antidesign',
  'aol',
  'aperture',
  'aqua',
  'artdeco',
  'artnouveau',
  'artsandcrafts',
  'asciiart',
  'atarigem',
  'atlassian',
  'atomic'
] as const;

const COLOR_TOKEN_NAMES = new Set([
  '--accent', '--accent-2', '--accent-3', '--accent-4', '--accent-5', '--accent-6',
  '--bg', '--bg-alt', '--blotter-ink', '--blotter-paper', '--border', '--card',
  '--chip-bg', '--chip-text', '--danger', '--field-bg', '--header-bg', '--header-fg',
  '--header-hover', '--link', '--modal-bg', '--muted', '--neo-hi', '--neo-lo',
  '--on-accent', '--on-accent-3', '--overlay', '--phos', '--phos-bloom', '--phos-bright',
  '--phos-dim', '--screen', '--scrollbar-border', '--scrollbar-button-bg', '--scrollbar-corner',
  '--scrollbar-thumb-active-bg', '--scrollbar-thumb-bg', '--scrollbar-thumb-hover-bg',
  '--scrollbar-track-bg', '--sidebar-bg', '--success', '--swiss-red', '--table-even',
  '--table-header', '--table-hover', '--text', '--warning-bg', '--warning-border',
  '--win31-dk', '--win31-face', '--win31-hi', '--win31-light', '--win31-shadow', '--win31-title'
]);

function isCssColorValue(value: string): boolean {
  if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)) return true;

  const rgba = value.match(/^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(0(?:\.\d+)?|1(?:\.0+)?)\s*\)$/i);
  if (rgba) return rgba.slice(1, 4).every(component => Number(component) <= 255);

  const gradient = value.match(/^linear-gradient\(-?\d+(?:\.\d+)?deg,\s*(.+)\)$/i);
  if (!gradient) return false;
  const stops = gradient[1].split(',');
  return [2, 3].includes(stops.length) && stops.every(stop => /^\s*#[\da-f]{6}\s+\d+(?:\.\d+)?%\s*$/i.test(stop));
}

describe('web-page style catalog', () => {
  it('matches the pinned Provider Hub source inventory exactly and without duplicates', () => {
    const ids = WEB_PAGE_STYLES.map(style => style.id);

    expect(Object.isFrozen(WEB_PAGE_STYLE_IDS)).toBe(true);
    expect(WEB_PAGE_STYLE_SOURCE.revision).toBe('d89081fd67cb13532b57981b87fd587adcd5a9dc');
    expect(WEB_PAGE_STYLE_SOURCE.retrievedOn).toBe('2026-12-09');
    expect(WEB_PAGE_STYLE_IDS).toEqual(EXPECTED_PROVIDER_HUB_IDS);
    expect(ids).toEqual(EXPECTED_PROVIDER_HUB_IDS);
    expect(new Set(ids).size).toBe(EXPECTED_PROVIDER_HUB_IDS.length);
    expect(new Set(WEB_PAGE_STYLES.map(style => style.name)).size).toBe(EXPECTED_PROVIDER_HUB_IDS.length);
    expect(new Set(WEB_PAGE_STYLES.map(style => style.guidance.direction)).size).toBe(EXPECTED_PROVIDER_HUB_IDS.length);
  });

  it('lists frozen, complete entries with source tokens and actionable guidance', () => {
    expect(getAllWebPageStyles()).toBe(WEB_PAGE_STYLES);
    expect(Object.isFrozen(WEB_PAGE_STYLES)).toBe(true);
    expect(WEB_PAGE_STYLE_MODE_GUIDANCE).toHaveLength(5);

    for (const style of getAllWebPageStyles()) {
      expect(getWebPageStyle(style.id)).toBe(style);
      expect(selectWebPageStyle(style.id)).toBe(style);
      expect(style.name.trim().length).toBeGreaterThan(2);
      expect(style.guidance.direction.trim().length).toBeGreaterThan(50);
      expect(style.guidance.layoutCues.length).toBeGreaterThanOrEqual(2);
      expect(style.guidance.surfaceCues.length).toBeGreaterThanOrEqual(2);
      expect(style.guidance.componentCues.length).toBeGreaterThanOrEqual(2);
      expect(style.typography.fontFamily).toBe(style.sourceTokens['--font']);
      expect(style.interaction.hover.length).toBeGreaterThan(0);
      expect(style.interaction.active.length).toBeGreaterThan(0);
      expect(style.interaction.focus.some(value => value.startsWith('outline:'))).toBe(true);
      expect(style.interaction.motion.length).toBeGreaterThan(0);
      expect(style.modeOverrides.every(mode => ['light', 'dark', 'system', 'large', 'minimized'].includes(mode))).toBe(true);

      for (const [tokenName, tokenValue] of Object.entries(style.sourceTokens)) {
        expect(typeof tokenValue).toBe('string');
        expect(tokenValue.trim().length).toBeGreaterThan(0);
        if (COLOR_TOKEN_NAMES.has(tokenName)) {
          if (!isCssColorValue(tokenValue)) {
            throw new Error(`Invalid color token in ${style.id}: ${tokenName}=${tokenValue}`);
          }
        }
      }

      expect(style.sourceTokens['--radius']).toMatch(/^(?:0|\d+(?:\.\d+)?(?:px|rem|em|%))$/);
      expect(style.sourceTokens['--radius-sm']).toMatch(/^(?:0|\d+(?:\.\d+)?(?:px|rem|em|%))$/);
      expect(style.sourceTokens['--shadow'].trim().length).toBeGreaterThan(0);
    }
  });

  it('keeps representative styles meaningfully distinct', () => {
    const lcars = getWebPageStyle('lcars');
    const glass = getWebPageStyle('glassmorphism');
    const brutal = getWebPageStyle('neo-brutalism');
    const pixel = getWebPageStyle('pixel-8bit');
    const material = getWebPageStyle('material-design');
    const materialYou = getWebPageStyle('material-you');

    expect(lcars?.sourceTokens['--accent']).toBe('#ff9900');
    expect(lcars?.typography.letterSpacing).toBe('0.04em');
    expect(glass?.sourceTokens['--card']).toMatch(/rgba/);
    expect(glass?.guidance.surfaceCues.join(' ')).toMatch(/semitransparent|translucent/i);
    expect(brutal?.sourceTokens['--shadow']).toBe('4px 4px 0 #111111');
    expect(pixel?.sourceTokens['--radius']).toBe('0');
    expect(material).not.toBe(materialYou);
    expect(material?.sourceTokens['--font']).toMatch(/Roboto/);
    expect(materialYou?.sourceTokens['--radius']).toBe('20px');
  });

  it('resolves canonical IDs case-insensitively and preserves the source ID', () => {
    expect(getWebPageStyle('material-you')).toBe(getWebPageStyle('MATERIAL-YOU'));
    expect(selectWebPageStyle('FlUeNt-DeSiGn')?.id).toBe('fluent-design');
    expect(getWebPageStyle('winxp')?.id).toBe('winxp');
  });

  it.each([undefined, null, '', ' ', 'unknown', 'materialdesign', ' lcars ', 17, { id: 'lcars' }])(
    'returns undefined for invalid or unknown input: %p',
    (styleId) => {
      expect(getWebPageStyle(styleId)).toBeUndefined();
      expect(selectWebPageStyle(styleId)).toBeUndefined();
    }
  );

  it('keeps entry data independent and frozen', () => {
    const first = WEB_PAGE_STYLES[0];
    const second = WEB_PAGE_STYLES[1];

    expect(first).not.toBe(second);
    expect(first.sourceTokens).not.toBe(second.sourceTokens);
    expect(first.guidance.layoutCues).not.toBe(second.guidance.layoutCues);
    expect(first.interaction.hover).not.toBe(second.interaction.hover);
    expect(first.modeOverrides).not.toBe(second.modeOverrides);
    expect(Object.isFrozen(first)).toBe(true);
    expect(Object.isFrozen(first.sourceTokens)).toBe(true);
    expect(Object.isFrozen(first.guidance)).toBe(true);
    expect(Object.isFrozen(first.guidance.layoutCues)).toBe(true);
    expect(Object.isFrozen(first.interaction)).toBe(true);
  });

  it('does not add web-page IDs to the vendor registry or change vendor fallback', () => {
    expect(getAllVendorStyles()).toEqual([GOOGLE_MODERN, MICROSOFT_FLUENT, AMAZON_CLOUDSCAPE]);
    expect(selectVendorStyle()).toBe(GOOGLE_MODERN);
    expect(selectVendorStyle({ vendor: 'microsoft' })).toBe(MICROSOFT_FLUENT);
    expect(getVendorStyle('amazon')).toBe(AMAZON_CLOUDSCAPE);
    expect(getWebPageStyle('amazon')).toBeUndefined();
  });
});
