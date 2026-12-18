import { EmojiPicker, Inline } from '@dotm4x/ui'

export default function Start() {
  return (
    <Inline gap={4}>
      <EmojiPicker defaultValue="🎉" />
      <EmojiPicker placeholder="Pick a mood" />
    </Inline>
  )
}
