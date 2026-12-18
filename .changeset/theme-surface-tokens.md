---
'@dotm4x/ui': minor
---

Themes can now restyle more of the interface. New variables, each read by the components it belongs to: `--m4x-blur-floating` softens what is behind menus, popovers, dialogs, sheets, tooltips, and toasts, and is off for people who prefer less transparency; `--m4x-opacity-hover`, `--m4x-opacity-pressed`, and `--m4x-opacity-disabled` set how strongly controls show those states; `--m4x-image-primary` lays a gradient over primary fills (buttons, badges, checkboxes, switches, sliders, progress, the selected day, the current step); `--m4x-image-background` lays a picture behind a page that paints it; `--m4x-font-family-display` sets the face of headings and titles; `--m4x-color-link` colors links; and `--m4x-color-selection` colors selected text. All keep the look of the default theme until a theme says otherwise. The unavailable look of controls is now one value instead of a different one in each.
