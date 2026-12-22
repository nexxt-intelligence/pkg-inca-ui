# inca-ui

## 7.20.4

### Patch Changes

-   6b3ddea: feat: use Avatar for the AppShell profile nav link, with initials fallback

## 7.20.3

### Patch Changes

-   a41003f: feat: re-export Mantine Avatar

## 7.20.2

### Patch Changes

-   a0c426d: fix: clean up AppShell and Switch ui

## 7.20.1

### Patch Changes

-   d2bb954: feat: editable AppShell header title

    -   `onHeaderTitleChange` makes the title editable, like the question name editor: an input that looks like the title and is underlined on hover and while editing. Enter or clicking outside saves (called with the trimmed title when it changed), Escape cancels
    -   `isHeaderTitleEditing` focuses the title, e.g. right after creating a dashboard, so the cursor is already in it; `onHeaderTitleEditingChange` reports focus and blur

## 7.20.0

### Minor Changes

-   565b118: feat: add Popover component with List variant

## 7.19.1

### Patch Changes

-   543da6f: feat: add divider above createable on Select and MultiSelect

## 7.19.0

### Minor Changes

-   4c9e7d0: feat: styled `Table` and `Pagination`

    -   `Table` is now an inca-ui component instead of the plain Mantine re-export: a rounded border, a gray header row with monospace labels, row dividers and top-aligned cells. It wraps the table in a `div` that scrolls horizontally. `withBorder` (default `true`) controls the outer border. Adds `Table.CellText` for a cell with a main line and a smaller `description` line, with a `muted` option
    -   `Pagination` is now an inca-ui component instead of the plain Mantine re-export: compact 24px bordered controls with an accent active page. Adds `summary` (text on the left, controls on the right) and `hideOnSinglePage`
    -   Both keep their Mantine props, so existing usage still compiles. They look different, so check any screens that already use them

## 7.18.1

### Patch Changes

-   566fd76: fix: optional statusUrl prop on AnnouncementBar

## 7.18.0

### Minor Changes

-   373e08a: feat: add AnnouncementBar for scheduled maintenance, useMaintenanceStatus hook and AppShell announcement prop

## 7.17.0

### Minor Changes

-   e34a029: Standardize components, styles, tokens and stories; add Storybook docs pages and prop descriptions

    -   Fix class names that pointed at styles that don't exist, `"false"` class names, and props dropped by `Tabs` and `CollapsibleContainer` (they're now passed through to Mantine)
    -   `MiniModal` and `SplitPaneModal` (and their `Actions` / `Content` parts) have typed props instead of `any`, exported as `MiniModalProps`, `SplitPaneModalProps`, etc. `BadgeProps` is exported too
    -   `MiniModal`'s close button gets its intended styles, and `RichTextEditor`'s error message uses Mantine's input error style like the other inputs
    -   Components import each other by relative path instead of from the package entry
    -   CSS modules use Mantine slot names and design tokens; values that matched the scale now use tokens
    -   New typography tokens (`--font-family-*`, `--font-weight-*`, `--line-height-*`)
    -   Spacing, radius, font size, font, line height and shadow tokens now read their values from the Mantine theme (`--mantine-*` variables), so the theme is the single source
    -   The global CSS now sets the body font to `--font-family-sans` (Source Sans 3), so plain text matches Mantine components
    -   `Input` is marked `@deprecated` (use `TextInput`, `NumberInput` or `PasswordInput`)
    -   Storybook: a description for every component (with a link to its Mantine or Tabler docs), prop descriptions, pages for Getting Started, Tokens, Typography, a Cheat Sheet (design value → token) and the Mantine layout components, and contributing steps in the README

## 7.16.0

### Minor Changes

-   09fc26e: Add image upload, replacement, and resizing to RichTextEditor, along with read-only and blur callbacks for report cards.

## 7.15.0

### Minor Changes

-   bb89dc2: feat: accept brand logo props on AppShell for white labeling

## 7.14.0

### Minor Changes

-   be89421: feat: update theme and colors for white labeling

## 7.13.2

### Patch Changes

-   8baef40: feat: children prop on Alert is optional, add tooltip to individual Checkbox and Radio

## 7.13.1

### Patch Changes

-   5cdd46d: feat: extract Footer into reusable component with absolute positioning

## 7.13.0

### Minor Changes

-   cc37b25: feat: add file item to Dropzone, loading state for Alerts, privacy/terms to AppShell

## 7.12.0

### Minor Changes

-   a5e606a: feat: add headerTitleAddon prop on AppShell

## 7.11.2

### Patch Changes

-   f1ec676: fix: add forwardRef support to Button and ActionIcon

## 7.11.1

### Patch Changes

-   5e6f366: fix: add maxSizeLabel prop to Dropzone, update formatBytes function, and update AppShell header width

## 7.11.0

### Minor Changes

-   6660b04: refactor: implement StrictProps type for improved prop handling across components

## 7.10.2

### Patch Changes

-   84fffdf: fix: update CSS selectors for Tabs component to ensure proper styling

## 7.10.1

### Patch Changes

-   03b69fd: fix: ensure LinkCopyInput component has full width and AppShell main content height

## 7.10.0

### Minor Changes

-   d26004b: fix: AppShell styling and all input readOnly handling; feat: add LinkCopyInput component

## 7.9.1

### Patch Changes

-   460f45a: fix: handle modal confirm close behavior

## 7.9.0

### Minor Changes

-   888515b: feat: add Dropzone component

## 7.8.0

### Minor Changes

-   cb015eb: feat: add tooltipProps to Label, Modal onConfirm, Button width updates; feat: add custom create action to Select and MultiSelect and non-removable values to MultiSelect

## 7.7.1

### Patch Changes

-   4d2f41d: fix: omit prefix from MantineTextInputProps to resolve type conflict and capitalize labels

## 7.7.0

### Minor Changes

-   248a0b8: feat: add prefix ui to TextInput; refactor: update CSS variables and styles for consistency across components

## 7.6.2

### Patch Changes

-   311cfa8: feat: add design tokens and update theme configuration; chore: lint reorder sizes in semantic order; fix: disabled state for RichTextEditor

## 7.6.1

### Patch Changes

-   a056f77: change bg colour in AppShell

## 7.6.0

### Minor Changes

-   9ec7f8e: add `muted` variant to `ActionIcon`

## 7.5.1

### Patch Changes

-   a13e336: fix icon rotation

## 7.5.0

### Minor Changes

-   1032a0d: support icon rotation in ActionIcon

## 7.4.1

### Patch Changes

-   181b52c: clamp AppShell content max width to 100rem

## 7.4.0

### Minor Changes

-   8e55181: Add optional tooltips to menu items

## 7.3.3

### Patch Changes

-   04812d5: fix: update CollapsibleContainer padding and add conditional rendering for Tabs list

## 7.3.2

### Patch Changes

-   6e1ebf6: fix: add missing type exports for Mantine components

## 7.3.1

### Patch Changes

-   db2b8b7: fix: input description position

## 7.3.0

### Minor Changes

-   b481e09: feat: add SplitButton component

## 7.2.2

### Patch Changes

-   ac324a3: fix: update styles for input descriptions and rich text editor answer refs

## 7.2.1

### Patch Changes

-   93e6b9a: fix: update RichTextEditor and Button styles

## 7.2.0

### Minor Changes

-   18cd7b1: feat: add custom disabled css for RichTextEditor and add floating tooltip and small style fix for AppShell footer

## 7.1.1

### Patch Changes

-   8941760: fix: overflow bug RTE

## 7.1.0

### Minor Changes

-   bd909bd: add eslint plugin and format all files; update input styling when its read only; add RichTextEditor component with answer referencing handling

## 7.0.0

### Major Changes

-   3f906f3: clean up components and stories; add contained variant to Tabs; add Modal component and update useConfirmationModal hook

## 6.9.6

### Patch Changes

-   055d265: refactor: update Badge and Icon components, enhance theme configuration, and clean up unused code

## 6.9.5

### Patch Changes

-   5c33ff2: fix: hardcoded user profile link

## 6.9.4

### Patch Changes

-   eadb17d: feat: add tooltip to Checkbox and Radio Groups

## 6.9.3

### Patch Changes

-   5d243e8: fix: temp make AppShell header props optional

## 6.9.2

### Patch Changes

-   0d8801d: fix styling for ActionCard

## 6.9.1

### Patch Changes

-   7f04989: fix: List overflow bug

## 6.9.0

### Minor Changes

-   d6c4056: feat: add Prism component

## 6.8.14

### Patch Changes

-   ed7a1a7: fix bug

## 6.8.13

### Patch Changes

-   0e724b0: expose ConfirmationModalProps

## 6.8.12

### Patch Changes

-   373bf2a: fix types

## 6.8.11

### Patch Changes

-   e9bdd2a: improve confirmModal props

## 6.8.10

### Patch Changes

-   e86113d: fix: make List children prop optional

## 6.8.9

### Patch Changes

-   f5f02c3: fix: update List props to make items optional and handle children

## 6.8.8

### Patch Changes

-   1e43d35: fix: spread props in AppShell component

## 6.8.7

### Patch Changes

-   815bdb0: fix Badge background color

## 6.8.6

### Patch Changes

-   9c353d0: fix ActionCard label styling

## 6.8.5

### Patch Changes

-   ecbc6c5: fix ActionCard import

## 6.8.4

### Patch Changes

-   68a3356: Introduce ActionCard component

## 6.8.3

### Patch Changes

-   47613f6: fix: default button size to sm

## 6.8.2

### Patch Changes

-   5db013a: Fix AppShell text sizes

## 6.8.1

### Patch Changes

-   9b6747b: fix Badge component

## 6.8.0

### Minor Changes

-   9d6dcbd: feat: update AppShell header and add fixed header support

## 6.7.3

### Patch Changes

-   b0f58c8: fix: add custom size prop to Icon

## 6.7.2

### Patch Changes

-   4992041: fix: update AppShell props to make openFeedback and openHelp optional; add cursor pointer to Checkbox and Radio styles

## 6.7.1

### Patch Changes

-   c8a8cff: fix: TextInput component to support ReactNode as icon

## 6.7.0

### Minor Changes

-   e18dafc: add Anchor component

## 6.6.3

### Patch Changes

-   8fef596: fix Icon color

## 6.6.2

### Patch Changes

-   7c9fdf4: Allow external control of `Tabs` component

## 6.6.1

### Patch Changes

-   b1087ac: Add short transition to button colors

## 6.6.0

### Minor Changes

-   9c0a4a3: Allow `Alert` to manage it's own open/close state

## 6.5.5

### Patch Changes

-   3c48766: remove Feedback from AppShell nav

## 6.5.4

### Patch Changes

-   78a98ac: Pass through TextArea props from ChatInput

## 6.5.3

### Patch Changes

-   fda18ca: fix AppShell footer logo position

## 6.5.2

### Patch Changes

-   81c152e: fix export ChatInput component

## 6.5.1

### Patch Changes

-   2588581: fix Alert styling

## 6.5.0

### Minor Changes

-   8d258e6: add ChatInput component and update Alert and Label

## 6.4.7

### Patch Changes

-   357e3ad: add description to collapsible container header

## 6.4.6

### Patch Changes

-   58a20c6: fix multiselect overflow

## 6.4.5

### Patch Changes

-   7ad0e5f: fix for disabling Radio

## 6.4.4

### Patch Changes

-   b5aac09: add tooltip to CollapsibleContainer

## 6.4.3

### Patch Changes

-   4c98e64: fix input error message wrapping

## 6.4.2

### Patch Changes

-   a1c9080: more css updates

## 6.4.1

### Patch Changes

-   514e921: update styling for Tabs and CollapsibleContainer and in general

## 6.4.0

### Minor Changes

-   ffc8b4f: update styling and some props for Tabs, Alert, and CollapsibleContainer

## 6.3.5

### Patch Changes

-   d5b9e46: update TextArea styling

## 6.3.4

### Patch Changes

-   52826f4: fix input focus state again

## 6.3.3

### Patch Changes

-   008db92: small fix for focus border

## 6.3.2

### Patch Changes

-   5b97f85: force focus border on inputs

## 6.3.1

### Patch Changes

-   ce1f874: updated MultiSelect and CollapsibleContainer styling and added fullWidth prop to Tabs

## 6.3.0

### Minor Changes

-   e6642a3: update some component styling and update types

## 6.2.0

### Minor Changes

-   f298c40: Update Label and AppShell

## 6.1.1

### Patch Changes

-   2ad47ab: Add exports for new components

## 6.1.0

### Minor Changes

-   3c1b00c: added TextArea, NumberInput, SegmentedControl and updated MultiSelect and Alert

## 6.0.0

### Major Changes

-   dc20de2: refactor and update majority components, storybook wip

## 5.2.0

### Minor Changes

-   0d82574: fixed some storybook styling bugs and updated Checkbox, Checkbox.Group and RadioGroup to allow nested content

## 5.1.1

### Patch Changes

-   c83e5fc: cleaned up mantine exports by grouping them

## 5.1.0

### Minor Changes

-   b19e912: added mantine component exports

## 5.0.0

### Major Changes

-   f548056: New version of inca-ui with Vite

## 3.3.1

### Patch Changes

-   ace72b1: added fix for sidebar - styling changes

## 3.3.0

### Minor Changes

-   9250e14: Upgrade React and Tailwind versions

## 3.2.1

### Patch Changes

-   45550f9: fix README

## 3.2.0

### Minor Changes

-   3739106: update README

## 3.1.0

### Minor Changes

-   11211b5: test changeset
-   fa565c5: fix changeset publish action
-   11e3d0f: initialize changeset publish action
-   e3288b0: fix changeset release workflow
-   11211b5: test changeset publish

### Patch Changes

-   c565b8d: test changeset
