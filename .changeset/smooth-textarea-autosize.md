---
'@dotm4x/ui': major
---

**Breaking:** `Textarea`, `InputGroup.Textarea`, and `Card` no longer accept an `autoSize` prop; they always grow and shrink smoothly with their content. Remove the prop from usages. `Composer.Input` now also grows and shrinks smoothly as its lines change.
