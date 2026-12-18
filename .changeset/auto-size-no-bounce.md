---
'@dotm4x/ui': patch
---

`AutoSize` no longer overshoots when its content changes size. It uses a critically damped spring by default, so the size settles without bouncing. Pass `transition` to choose another.
