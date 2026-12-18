---
'@dotm4x/ui': patch
---

The items of a `Menubar` menu now arrive one after another when the menu opens, as they do in `Select`, `Combobox`, and the other menus. The entrance looked for the popup one level too high inside the menubar, so it never ran.
