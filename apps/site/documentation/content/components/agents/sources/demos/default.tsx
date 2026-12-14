import { Sources } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(30rem, 100%)' }}>
      <Sources>
        <Sources.Item
          description="Components for every state of an interface."
          href="https://ui.dotm4x.com"
          title="dotm4x/ui"
        />
        <Sources.Item
          description="How focus and motion behave in every theme."
          href="https://ui.dotm4x.com/documentation/guidelines"
          title="Guidelines"
        />
        <Sources.Item href="https://example.com/report" title="Annual report" />
      </Sources>
    </div>
  )
}
