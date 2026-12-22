---
'@dotm4x/ui': major
---

**Breaking:** `HighlightEffect` is replaced by `Highlight`, a single surface that glides between elements marked with `data-highlighted`. Render `<Highlight />` as the first child of a positioned container and mark the active item instead of wrapping items in `HighlightEffect`. The new component accepts `selector`, `attributes`, and `followTargetShape` to choose its target and match its corners.
