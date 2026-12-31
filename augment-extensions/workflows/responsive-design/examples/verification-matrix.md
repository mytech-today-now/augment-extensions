# Synthetic Responsive Verification Matrix

This fictional matrix shows how to write observable responsive checks. Replace P with each breakpoint that the component actually uses. A blank or not-run result is not a pass.

| Case | Setup | Observable pass condition | Evidence |
|---|---|---|---|
| Narrow content | Longest expected title, translated action label, empty owner, and empty result | All required text and actions remain reachable. Nothing is clipped or covered. | Not run in this example |
| Intermediate width | Actual project content between narrow and wide layouts | Items wrap or resize without collision, abrupt jumps, or unexplained page overflow. | Not run in this example |
| Breakpoint neighbors | CSS-pixel widths immediately below P, at P, and immediately above P | No gap, overlap, hidden control, or unstable switch at the boundary. | Not run in this example |
| Short viewport | Dialog or sticky controls with the on-screen keyboard open | Close, save, and other essential controls remain reachable by scrolling. | Not run in this example |
| Orientation | Portrait and landscape orientations where supported | Content order and essential actions remain available in both orientations unless one orientation is essential and documented. | Not run in this example |
| Text resize and reflow | Project-required zoom and text-size settings | Text, controls, and instructions remain visible and operable without unintended two-direction scrolling. | Not run in this example |
| Keyboard | Tab through navigation, filters, rows, dialog, and actions | Focus follows the content order, remains visible, and is not trapped behind a responsive menu or overlay. | Not run in this example |
| Touch | Use controls with a touch input method | Targets have usable size and spacing for the applicable project standard. | Not run in this example |

Automated checks can record overflow, element geometry, and DOM state for the exact fixture and viewports they run. They do not establish that text is understandable, focus is easy to follow, touch is comfortable, or assistive technology behavior is usable. Add a manual visual and interaction review for those questions.
