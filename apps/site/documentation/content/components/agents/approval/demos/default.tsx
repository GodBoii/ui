import { Approval, type ApprovalState } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [state, setState] = useState<ApprovalState>('pending')

  return (
    <div style={{ width: 'min(30rem, 100%)' }}>
      <Approval
        description="It deletes the build folder and cannot be undone."
        state={state}
        title="Run rm -rf build?"
        onApprove={() => {
          setState('approved')
        }}
        onDeny={() => {
          setState('denied')
        }}
      />
    </div>
  )
}
