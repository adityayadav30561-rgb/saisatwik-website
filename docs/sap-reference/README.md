# SAP screen style guide

Every SAP mock-up on the site follows the two reference screenshots in this folder:

- `ref-fiori-list-report.png`: Fiori 2.0 (Belize) list report, "Network Activity Overview".
- `ref-sap-gui-mm02.png`: classic SAP GUI for Windows, MM02 "Change Material" with the F1 Technical Information pop-up.

## Rules

- **Look like the real product, not a designer dashboard.** Dense tables, square corners (4px max), hairline borders, no pills, no soft drop shadows, no gradients except the shell bar.
- **Type:** `.sap-ui` class: SAP "72" where installed, otherwise Arial. No site fonts inside screens.
- **Fiori shell (`FioriShell`):** light steel-blue Belize bar with user, back and home icons, the customer's logo (fictional "Al Rimal Construction"), and the app title centred with a chevron.
- **No SAP logo or SAP marks** until partner status is confirmed. The logo slot shows the customer's logo, as real tenants do.
- **Colours** (Belize tokens in `globals.css`):
  - Links and keys: `#0a6ed1`.
  - Text: `#32363a`. Secondary text: `#6a6d70`.
  - Lines: `#e5e5e5`.
  - Positive `#2b7d2b`, critical `#e9730c`, negative `#bb0000`.
  - Charts: `#5899da`.
- **Statuses** are coloured text, optionally with an icon (CNF, REL, "✔ Cleared"), never filled badges.
- **Data** is plausible GCC project data: SAR amounts, DD.MM.YYYY dates, SAP-style IDs (RMD-2601-03, 4000321, 4500018832).
- **Animation hooks:** `data-row`, `data-grow-x`, `data-grow-y`, `data-count`, `data-draw` (see `animateScreen` in `src/lib/gsap.ts`).
- **Review:** every screen renders at 1440×900 at `/lab/screens/<key>/`.
