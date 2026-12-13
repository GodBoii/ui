import { Reasoning } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(28rem, 100%)' }}>
      <Reasoning duration={4}>
        The question asks about the header. I should check the component first, then the styles that
        it uses, before I answer.
      </Reasoning>
    </div>
  )
}
