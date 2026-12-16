import type { ComponentType, ReactNode } from 'react'

import { classNames } from '../../helpers/class-names.js'
import { useTravel } from '../../helpers/use-travel.js'
import {
  type FloatingPlacement,
  FloatingPopup,
  type FloatingPositionerProps,
} from '../floating-popup/floating-popup.js'

interface TravelProps {
  'data-travel'?: '' | undefined
}
type MorphablePopupProps<TPopupProps extends object> = Omit<TPopupProps, 'className'> & {
  className?: string | undefined
}

interface MorphPopupProps<
  PopupProps extends object,
  PositionerSpecificProps extends object = object,
> {
  Portal: ComponentType<{ children?: ReactNode; container?: HTMLElement; keepMounted?: boolean }>
  Positioner: ComponentType<
    FloatingPositionerProps & NoInfer<PositionerSpecificProps> & TravelProps
  >
  Popup: ComponentType<MorphablePopupProps<PopupProps>>
  /** Identity of the active trigger, so one popup can travel between several triggers. */
  trigger: string | null | undefined
  /** Position relative to the active trigger. */
  placement: FloatingPlacement
  /** Props specific to the popup primitive. */
  popupProps: Omit<PopupProps, 'className'>
  /** Optional portal destination. */
  container?: HTMLElement | undefined
  /** Props specific to the positioning primitive. */
  positionerProps?: PositionerSpecificProps | undefined
  /** Class applied to the positioning element. */
  positionerClassName?: string | undefined
  /** Additional class applied to the popup. */
  popupClassName?: string | undefined
}

/** Shares the travel behavior and morph surface between menus and tooltip groups. */
export function MorphPopup<
  PopupProps extends object,
  PositionerSpecificProps extends object = object,
>(props: MorphPopupProps<PopupProps, PositionerSpecificProps>): ReactNode {
  const {
    Portal,
    Positioner,
    Popup,
    trigger,
    container,
    placement,
    positionerProps,
    positionerClassName,
    popupProps,
    popupClassName,
  } = props
  const travel = useTravel(trigger)

  const morphPositionerProps: PositionerSpecificProps & TravelProps = Object.assign(
    {},
    positionerProps,
    { 'data-travel': travel },
  )
  const morphPopupProps: MorphablePopupProps<PopupProps> = {
    ...popupProps,
    className: classNames('m4x-morph-popup', popupClassName),
  }

  return (
    <FloatingPopup<MorphablePopupProps<PopupProps>, PositionerSpecificProps & TravelProps>
      Portal={Portal}
      Positioner={Positioner}
      Popup={Popup}
      container={container}
      placement={placement}
      positionerClassName={classNames('m4x-morph-positioner', positionerClassName)}
      positionerProps={morphPositionerProps}
      popupProps={morphPopupProps}
    />
  )
}

import '../../styles/morph.css'
