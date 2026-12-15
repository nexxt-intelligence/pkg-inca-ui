---
'inca-ui': minor
---

Standardize components, styles, tokens and stories; add Storybook docs pages and prop descriptions, `AnnouncementBar`, and styled `Table` and `Pagination`

-   Fix class names that pointed at styles that don't exist, and props dropped by `Tabs` and `CollapsibleContainer` (they're now passed through to Mantine)
-   `Checkbox` and `Radio` support `tooltip` / `tooltipProps`, like the other inputs
-   `MiniModal`'s close button gets its intended styles, and `RichTextEditor`'s error message uses Mantine's input error style like the other inputs
-   Components import each other by relative path instead of from the package entry
-   CSS modules use Mantine slot names and design tokens; values that matched the scale now use tokens, and the `MultiSelect` option highlight now follows the white-label brand color
-   New typography tokens (`--font-family-*`, `--font-weight-*`, `--line-height-*`)
-   Spacing, radius, font size, font, line height and shadow tokens now read their values from the Mantine theme (`--mantine-*` variables), so the theme is the single source
-   The global CSS now sets the body font to `--font-family-sans` (Source Sans 3), so plain text matches Mantine components
-   `Input` is marked `@deprecated` (use `TextInput`, `NumberInput` or `PasswordInput`)
-   New `AnnouncementBar` for scheduled maintenance: a red bar with a "Scheduled maintenance" badge, the message and a close button. It reads the maintenance status from the optional `statusUrl` with the new `useMaintenanceStatus` hook, and `AppShell`'s new `announcement` prop pins it full-width at the top of the window
-   `Table` is now an inca-ui component instead of the plain Mantine re-export: a rounded border, a gray header row with monospace labels, row dividers and top-aligned cells. It wraps the table in a `div` that scrolls horizontally. `withBorder` (default `true`) controls the outer border. It keeps Mantine's `Table.Thead`, `Table.Tr`, `Table.Td`, … and adds `Table.CellText` for a cell with a main line and a smaller `description` line, with a `muted` option
-   `Pagination` is now an inca-ui component instead of the plain Mantine re-export: compact 24px bordered controls with an accent active page. Adds `summary` (text on the left, controls on the right) and `hideOnSinglePage`
-   `Table` and `Pagination` keep their Mantine props (except `Table`'s `withTableBorder`, replaced by `withBorder`), so existing usage still compiles. They look different, so check any screens that already use them
-   `Select` and `MultiSelect` show a divider above the "add" (creatable) option
-   Storybook: a description for every component (with a link to its Mantine or Tabler docs), prop descriptions, pages for Getting Started, Tokens, Typography, a Cheat Sheet (design value → token) and the Mantine layout components, and contributing steps in the README
