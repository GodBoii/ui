import { Diff } from '@dotm4x/ui'

const patch = [
  '--- a/package.json',
  '+++ b/package.json',
  '@@ -3,5 +3,5 @@',
  '   "name": "app",',
  '-  "version": "1.0.0",',
  '+  "version": "1.1.0",',
  '   "private": true,',
].join('\n')

export default function Patch() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <Diff filename="package.json" patch={patch} />
    </div>
  )
}
