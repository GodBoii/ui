import { forwardRef, type ReactNode } from 'react'

import { useMessages } from '../../internal/i18n/messages.js'
import { Select, type SelectProps } from '../../selection/select/select.js'

import { messages } from './messages.js'

import './model-picker.css'

/** A model that people can choose. */
export interface ModelPickerModel {
  /** What choosing it reports, such as its identifier. */
  value: string
  /** The name of the model. It is shown in the list and in the button. */
  label: string
  /** A line under the name, such as what the model is good at. */
  description?: ReactNode | undefined
  /** Who offers the model. Models of the same provider are grouped under its name. */
  provider?: string | undefined
  /** Prevents the model from being chosen. */
  disabled?: boolean | undefined
}

/** Props for {@link ModelPicker}, in addition to the state props of a select. */
export type ModelPickerProps = Omit<SelectProps, 'children'> & {
  /** The models to choose from, in order. */
  models: readonly ModelPickerModel[]
  /** Name of the button for assistive technology. Defaults to the translated `Model`. */
  label?: string | undefined
  /** Shown in the button while no model is chosen. Defaults to the translated `Select a model`. */
  placeholder?: string | undefined
  /** Class of the button. */
  className?: string | undefined
}

/**
 * A button that opens the list of models to choose from. Models of the same provider are grouped
 * under its name, and each can say what it is good at. It is a select, so it takes the same state
 * props, and its ref reaches the button.
 */
export const ModelPicker = forwardRef<HTMLButtonElement, ModelPickerProps>(function ModelPicker(
  { className, label, models, placeholder, ...props },
  ref,
) {
  const text = useMessages(messages)
  const hint = placeholder ?? text.placeholder
  const providers = [...new Set(models.map((model) => model.provider))]

  return (
    <Select {...props}>
      <Select.Trigger
        ref={ref}
        aria-label={label ?? text.model}
        {...(className !== undefined && { className })}
      >
        <Select.Value placeholder={hint}>
          {(value) => models.find((model) => model.value === value)?.label ?? hint}
        </Select.Value>
        <Select.Icon />
      </Select.Trigger>
      <Select.Content>
        <Select.List>
          {providers.map((provider) => {
            const items = models
              .filter((model) => model.provider === provider)
              .map((model) => (
                <Select.Item
                  key={model.value}
                  disabled={model.disabled}
                  label={model.label}
                  value={model.value}
                  {...(model.description !== undefined && { description: model.description })}
                >
                  {model.label}
                </Select.Item>
              ))

            return provider === undefined ? (
              items
            ) : (
              <Select.Group key={provider}>
                <Select.GroupLabel>{provider}</Select.GroupLabel>
                {items}
              </Select.Group>
            )
          })}
        </Select.List>
      </Select.Content>
    </Select>
  )
})
