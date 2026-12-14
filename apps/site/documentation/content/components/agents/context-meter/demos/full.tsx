import { ContextMeter } from '@dotm4x/ui'

export default function Full() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <ContextMeter max={200000} used={191000} />
    </div>
  )
}
