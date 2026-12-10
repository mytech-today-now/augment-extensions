# Web-Page Style Catalog

The catalog covers the 41 theme IDs in the [Provider Hub stylesheet at revision `d89081fd67cb13532b57981b87fd587adcd5a9dc`](https://github.com/mytech-today-now/providers-with-style/blob/d89081fd67cb13532b57981b87fd587adcd5a9dc/public/provider-hub.css). Raw token values and declared state or mode values are curated source data. Guidance about layout and component use is interpretation, labeled separately in each entry.

## List available IDs

```typescript
import {
  getAllWebPageStyles,
  getWebPageStyle,
  selectWebPageStyle,
  WEB_PAGE_STYLE_SOURCE
} from '../domains/web-page-styles/web-page-style-catalog';

const styles = getAllWebPageStyles();
const ids = styles.map(style => style.id);

console.log(ids);
console.log(WEB_PAGE_STYLE_SOURCE);
```

Use each exact source ID to keep the stylesheet reference stable. The ID list includes distinct entries such as `material-design`, `material-you`, `fluent-design`, and `windows-11-mica`.

## Select or look up an entry

```typescript
const style = selectWebPageStyle('material-you');

if (!style) {
  // Handle an unknown or malformed ID in the caller.
  throw new Error('Unsupported web-page style ID');
}

const accent = style.sourceTokens['--accent'];
const direction = style.guidance.direction;
const stateEvidence = style.interaction;
```

Both `selectWebPageStyle` and `getWebPageStyle` accept an unknown value and return the matched entry or `undefined`. Matching ignores letter case but does not trim, coerce, or approximate IDs. There is no vendor fallback. Use `getAllWebPageStyles()` to display available IDs before selection.

## Interpret the evidence

- `sourceTokens` stores custom property values from the pinned CSS, without copying application selectors or markup.
- `typography` records the declared font and any catalog-level letter-spacing note.
- `interaction` records source declarations for hover, active, focus, and motion where present, and labels any inherited shared declaration.
- `modeOverrides` identifies the source modes that override shared values.
- `guidance` describes reusable design direction, layout, surface, and component cues as interpretation.

The token and state data describe stylesheet declarations. They do not establish rendered contrast, accessibility conformance, responsive behavior, or behavior in a consuming application. Measure those against the target application and requirements.
