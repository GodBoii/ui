import { Approval } from '@dotm4x/ui'

export default function Detail() {
  return (
    <div style={{ width: 'min(30rem, 100%)' }}>
      <Approval
        description="It runs in the folder of the project."
        title="Install the dependencies?"
        onApprove={() => undefined}
        onDeny={() => undefined}
      >
        <code
          style={{
            display: 'block',
            padding: 8,
            borderRadius: 8,
            background: 'var(--m4x-color-surface-sunken)',
          }}
        >
          pnpm install --frozen-lockfile
        </code>
      </Approval>
    </div>
  )
}
