# Greenlight screens: Figma link

Figma file: https://www.figma.com/design/LLyChlmbeCTDX1kqM0zTXR
File key: `LLyChlmbeCTDX1kqM0zTXR`

| Screen | Figma node | Code |
| --- | --- | --- |
| 1 - Scan | `1:2` | `src/screens/ScanScreen.tsx` |
| 2 - Result recalled | `1:15` | `src/screens/ScanResultRecalledScreen.tsx` |
| 3 - Result reviews | `1:42` | `src/screens/ScanResultReviewsScreen.tsx` |

Shared tokens: `src/theme/tokens.ts`. Shared tab bar: `src/screens/TabBar.tsx`.

## Feedback loop

1. Design change in Figma: update the frame, then ask Claude to pull it with `get_design_context` on the node ID above.
2. Code change: edit the screen file on `claude-test`, then ask Claude to push the change to Figma with the same node ID.
3. Token changes: update `src/theme/tokens.ts` and the matching variables in Figma together.

## Notes

- Sample recall data in screen 2 comes from the Tubby Tots Fizzy Flask row in the toy recalls CSV at the repo root. Review text in screen 3 is placeholder copy, not real reviews.
- Screen 3 uses "Community" as the active tab because it sits under the community concerns area.
