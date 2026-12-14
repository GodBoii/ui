import type { ButtonProps } from '../../actions/button/button.js'
import type { ScrollAreaProps } from '../../content/scroll-area/scroll-area.js'

/** Props for {@link Conversation}, in addition to the scrollbar and edge props of a scroll area. */
export type ConversationProps = Omit<ScrollAreaProps, 'orientation'> & {
  /**
   * Called when the conversation reaches the end, or leaves it because someone scrolled up.
   */
  onAtBottomChange?: ((atBottom: boolean) => void) | undefined
  /**
   * Accessible name of the conversation. `aria-label` takes precedence; defaults to the translated `Conversation`.
   */
  label?: string | undefined
  /**
   * Whether the button that goes back to the end scrolls with an animation. It never animates
   * for people who ask for reduced motion.
   * @default `true`
   */
  smooth?: boolean | undefined
}

/** Props for {@link Conversation.ScrollButton}, in addition to native `button` attributes. */
export type ConversationScrollButtonProps = Omit<
  ButtonProps,
  'children' | 'onClick' | 'size' | 'variant'
> & {
  /**
   * Accessible name of the button. `aria-label` takes precedence; defaults to the translated `Scroll to the latest message`.
   */
  label?: string | undefined
}
