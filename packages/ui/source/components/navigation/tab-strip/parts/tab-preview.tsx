import { PreviewCard } from '@base-ui/react/preview-card'
import type { ComponentPropsWithoutRef, ReactElement } from 'react'

import { MorphPopup } from '../../../internal/primitives/morph-popup/morph-popup.js'
import type { TabStripPreviewPayload } from '../context.js'

/** The preview travels between tabs without duplicating their context menus. */
export function TabPreview({ shown }: { shown: TabStripPreviewPayload | undefined }): ReactElement {
  return (
    <MorphPopup<
      ComponentPropsWithoutRef<typeof PreviewCard.Popup>,
      ComponentPropsWithoutRef<typeof PreviewCard.Positioner>
    >
      Portal={PreviewCard.Portal}
      Positioner={PreviewCard.Positioner}
      Popup={PreviewCard.Popup}
      trigger={shown?.id}
      placement={{ align: 'start', sideOffset: 8 }}
      popupClassName="m4x-floating-surface m4x-tab-strip__preview"
      popupProps={{
        children: (
          <PreviewCard.Viewport className="m4x-morph-viewport">
            {shown && (
              <div className="m4x-tab-strip__preview-content">
                <div className="m4x-tab-strip__preview-heading">
                  <span aria-hidden="true">{shown.icon}</span>
                  <strong>{shown.label}</strong>
                </div>
                <div className="m4x-tab-strip__preview-body">{shown.content}</div>
              </div>
            )}
          </PreviewCard.Viewport>
        ),
      }}
    />
  )
}
