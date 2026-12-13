import { Markdown } from '@dotm4x/ui'

const document = `# Release notes

This release changes **three things**: the *header*, the ~~old~~ footer, and the order of the \`cards\`. See [the guide](https://example.com/guide) for more.

## What to do

1. Update the package
2. Run the migration:

   \`\`\`sh
   pnpm dlx migrate --all
   \`\`\`

3. Check the list
   - [x] Header
   - [ ] Footer

> Nothing else moved, and the tokens are the same.

| Area   | Before | After |
| :----- | -----: | ----: |
| Header |     48 |    56 |
| Footer |     32 |    40 |

---

\`\`\`tsx
export function Example() {
  return <Button>Save</Button>
}
\`\`\``

export default function Default() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <Markdown>{document}</Markdown>
    </div>
  )
}
