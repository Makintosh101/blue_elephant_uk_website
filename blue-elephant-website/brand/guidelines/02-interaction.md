# 02 Interaction

The little things matter. Every interactive element in every Blue Elephant product behaves the same way, so people learn it once. These rules are implemented once, in section 4 of `src/styles/core.css`, using the `interaction.*`, `motion.*` and `color.action.*` tokens. Components inherit them; they do not define their own.

## States

Every interactive element has these states and no others.

| State | What changes | Tokens |
|---|---|---|
| **Rest** | Nothing | |
| **Hover** | Filled controls darken one step. Outlined controls gain a Paper fill. Elements with an offset shadow move 2px toward the shadow, and the shadow shortens by 2px. Text links darken to Ink and the underline thickens to 2px. | `color.action.*-hover`, `interaction.hover-shift`, `interaction.underline-thickness-hover` |
| **Press** | As hover, moved 4px. | `interaction.press-shift` |
| **Focus** (keyboard) | 3px Amber outline, 3px away from the element. Same on light, dark and brand surfaces. Never removed. | `color.state.focus`, `interaction.focus-width`, `interaction.focus-offset` |
| **Selected** | Amber fill with Ink text (call-out markers, highlighted table rows use Amber Tint). | `color.state.selected-*` |
| **Disabled** | 45% opacity, no shadow, no movement, not-allowed cursor. | `interaction.disabled-opacity` |
| **Busy or done** | The label changes ("Added ✓") for 1.4 seconds, then returns. The control keeps its size. | `brand/copy.json` `actions` |

## What moves and what does not

- **Moves on hover:** anything clickable that has an offset shadow: primary hero buttons, product cards, sector cards.
- **Changes colour only:** buttons without a shadow, navigation links, tabs, table rows, filter rows.
- **Never changes on hover:** anything that is not clickable. A featured image with an offset shadow stays still. If it moves, it must do something when clicked.

## Links

- Links inside text are always underlined (1px, 4px below the text). Colour alone never marks a link.
- Navigation links are not underlined at rest. Hover shows a 2px bar under the word; the current page shows the bar in Electric.
- A link that opens a new page or downloads a file says so in its text: "Aquilon RS2 spec sheet (PDF)".

## Timing and motion

| Use | Duration | Token |
|---|---|---|
| Hover, press, focus | 150ms | `motion.duration-fast` |
| Bars, menus and panels entering | 250ms | `motion.duration-base` |
| Capability figures counting up | 1400ms, once | `motion.duration-count` |

One easing curve for everything: `motion.ease`.

When the visitor has reduced motion switched on: no transitions, no count-up (show the final number), no background video autoplay, no grid rub-out.

## Touch and pointer

- Minimum hit target is 44px in both directions (`layout.hit-target`).
- Hover-only behaviour must have a touch equivalent or be purely decorative. The grid rub-out is decorative and switches off on touch.
- On phones the primary action stays in reach in a fixed bottom bar.

## Keyboard

- Everything reachable with Tab, in reading order. A "Skip to content" link is the first stop on every page.
- Dialogs (the showreel player) trap nothing unexpected: Escape closes them and focus returns to the control that opened them.
- Icon-only buttons have a text name for screen readers.

## Feedback wording

Shared in `brand/copy.json`. Adding to a kit list always shows "Added ✓" on the button and updates the kit list count; it never navigates away.

## Checklist for a new component

1. Does it use `.be-raise` for any offset shadow, with no custom hover of its own?
2. Are hover, press, focus and disabled all visible and all from tokens?
3. Is every clickable area at least 44px?
4. Does it work with the keyboard alone, and with reduced motion on?
5. Are its labels in `brand/copy.json`?
