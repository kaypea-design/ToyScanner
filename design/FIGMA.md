# Greenlight screens: Figma link

Figma file: https://www.figma.com/design/LLyChlmbeCTDX1kqM0zTXR
File key: `LLyChlmbeCTDX1kqM0zTXR`

| Screen | Figma node | Code |
| --- | --- | --- |
| 1 - Scan | `1:2` | `src/screens/ScanScreen.tsx` |
| 2 - Result recalled | `1:15` | `src/screens/ScanResultRecalledScreen.tsx` |
| 3 - Result reviews | `1:42` | `src/screens/ScanResultReviewsScreen.tsx` |
| 4 - Official recalls | `6:4` | `src/sentinel/OfficialRecalls.tsx` |
| 5 - Toy safety scanner | `6:2` | `src/sentinel/ToySafetyScanner.tsx` |
| 6 - Community concerns | `6:3` | `src/sentinel/CommunityConcerns.tsx` |

Shared tokens: `src/theme/tokens.ts`. Shared tab bar: `src/screens/TabBar.tsx`.

Rows 4 to 6 are the uploaded Sentinel screens. They were built in Figma as editable frames. Photos are labelled placeholders.

Code Connect templates for rows 4 to 6 are in `src/sentinel/*.figma.ts`. They are not published, because the Figma plan does not allow custom mappings. The table above is the working link.

## Feedback loop

1. Design change in Figma: update the frame, then ask Claude to pull it with `get_design_context` on the node ID above.
2. Code change: edit the screen file on `claude-test`, then ask Claude to push the change to Figma with the same node ID.
3. New screen: add a row to the table above, with its Figma node and code file.
4. Token changes: update `src/theme/tokens.ts` and the matching variables in Figma together.

## Designer and developer simulation

One Figma file, two pages:

- **Page 1** (`0:1`): the designer's frames. Designer edits here.
- **Dev preview** (`10:2`): developer pushes land here, so they never overwrite the designer's frames.

Branches:

- `design/official-recalls`: designer's code changes (pulled from Figma).
- `dev/official-recalls`: developer's code changes (pushed to Figma's Dev preview page).

Merge both into `claude-test` through a pull request.

## Notes

- Sample recall data in screen 2 comes from the Tubby Tots Fizzy Flask row in the toy recalls CSV at the repo root. Review text in screen 3 is placeholder copy, not real reviews.
- Screen 3 uses "Community" as the active tab because it sits under the community concerns area.
