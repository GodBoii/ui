import { ContextMeter } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <ContextMeter max={200000} used={62400} />
    </div>
  )
}
