---
'@dotm4x/ui': minor
---

`ContextMenu` now moves from its previous pointer position to the new one when you right-click somewhere else while it is open, instead of jumping there. Group menus in `ContextMenu.Areas` to share one traveling popup between areas with different options, resizing and swapping the content in place; `TabStrip` uses it so its tab menus travel and swap between tabs.
