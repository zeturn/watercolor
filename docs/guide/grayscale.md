# Grayscale surfaces and form fields

Watercolor 2.0.1 gives cards and form fields separate grayscale ranges. The light
canvas is `#FFFFFF`. The four card backgrounds, from the page toward the innermost
panel, are `#FAFAFA`, `#F5F5F5`, `#F0F0F0`, and `#EBEBEB`. The `#CCCCCC` stop
(`--wc-gray-20`) is reserved for future use.

Use `surfaceLevel` on a neutral Card to pick one of the four backgrounds. The
filled Card defaults to level 1. A minimal Card with no level stays transparent.
Levels are explicit, so moving a component in the document doesn't change its
color. React and Next.js use `surfaceLevel={2}`, Vue uses `:surface-level="2"`,
Svelte uses `surfaceLevel={2}`, and Angular uses `[surfaceLevel]="2"`.

```tsx
import Card from '@zeturn/watercolor-react/Card'
import Input from '@zeturn/watercolor-react/Input'
import '@zeturn/watercolor-react/style.css'

export function Settings() {
  return (
    <Card title="Settings" variant="filled">
      <Card title="Account" surfaceLevel={2}>
        <Input label="Username" placeholder="Enter a username" />
      </Card>
    </Card>
  )
}
```

Custom containers can use `--wc-surface-1` through `--wc-surface-4`. For example,
`class="wc-surface-2"` applies the second background to a plain HTML element.

Form controls are borderless across variants. The filled controls use `#E0E0E0`
at rest, `#DBDBDB` on hover, and `#D1D1D1` on focus; outlined and standard
variants may use a transparent resting fill, but never add a field border or
underline. Keyboard focus stays visible with a soft focus halo. Error controls
use the danger fill, and disabled controls keep their disabled styling.

Dark mode uses its own ramp, with progressively lighter fills as surfaces nest.
In forced colors mode, use the system field colors and a visible system focus
indicator.

## Theme v2 overrides

Use the per-mode keys `surface1`, `surface2`, `surface3`, and `surface4` for
cards. `surfaceSubtle` still serves as the level 1 fallback when supplied by an
existing theme. Use `fieldBackground`, `fieldHover`, `fieldFocus`,
`fieldDisabled`, and `fieldPlaceholder` to customize controls independently.
`focusRing` overrides the focus halo. `fieldBorder` remains accepted for theme
compatibility, but Watercolor form controls no longer render it.

Keep labels and placeholder text readable against the field fill, and preserve
a visible keyboard focus indicator. See [WCAG 2.2 focus visible guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible).
