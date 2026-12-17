---
'inca-ui': patch
---

feat: editable AppShell header title

-   `onHeaderTitleChange` makes the title editable, like the question name editor: an input that looks like the title and is underlined on hover and while editing. Enter or clicking outside saves (called with the trimmed title when it changed), Escape cancels
-   `isHeaderTitleEditing` focuses the title, e.g. right after creating a dashboard, so the cursor is already in it; `onHeaderTitleEditingChange` reports focus and blur
