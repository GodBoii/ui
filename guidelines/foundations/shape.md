# Shape

Corners, borders, and curves tell the user which elements belong together. How round they are is decided by the [theme](./themes.md).

## Corners

Corners follow a consistent scale. Larger containers and popups use a larger radius, and small controls use a smaller one. Corners scale with the size of the element, so a small control never looks like a miniature container.

Nested elements should use a smaller radius than the element that contains them. This keeps curves concentric, so the inner shape looks like it belongs inside the outer one rather than fighting it. Derive the inner radius by subtracting the space between the two edges from the outer radius, including padding and border width.

Choosing an unrelated smaller radius leaves a visible gap or a lopsided curve instead of a concentric one.

| Do                                                                                                     | Don't                                                            |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Give an image inside a card a radius derived from the card's radius and the space between their edges. | Give the image the same radius as the card, or an unrelated one. |

## Borders

Borders define an edge that the surface change alone cannot. Use a light border when a surface needs definition against its background. Do not add a border where a change in surface already separates the content.

Two border widths are available. Use the subtle hairline for separators and nested edges, and the default width for control and container edges. The width should match the role of the edge, not the size of the element.

## Full rounding

Where a theme uses fully rounded shapes, such as capsules and circles, they are reserved for small, self-contained elements: status markers, badges, avatars, and switches. Large containers and text fields should not be fully rounded, because the curve would reduce the space available for content.

| Do                                           | Don't                                          |
| -------------------------------------------- | ---------------------------------------------- |
| Fully round a badge, an avatar, or a switch. | Fully round a large container or a text field. |

## Shape across components

Components of the same kind share a shape language. A component may vary in size, but it keeps its family's curve. Two components that appear side by side should not feel like they come from different systems.

## Shared radius roles

The size scale supplies the field, action, surface, and overlay radii. Themes can set these roles independently. Fields use the field radius, buttons use the action radius, persistent containers use the surface radius, and temporary surfaces use the overlay radius. Full rounding is suitable for circles and intentional capsules, including buttons in themes such as Material.

Where content sits against an inset edge, subtract the border and padding from the outer radius. Allow enough padding for the curve so text and controls stay clear of the corners.

## Principle

Shape may express any character without sacrificing structure. The user should always be able to tell where one element ends and another begins.
