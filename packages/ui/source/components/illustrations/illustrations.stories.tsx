import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'

import { Blueprint } from './blueprint.js'
import { BuildingDrawing } from './drawings/building.js'
import { CaughtUpDrawing } from './drawings/caught-up.js'
import { ComingSoonDrawing } from './drawings/coming-soon.js'
import { ComponentsDrawing } from './drawings/components.js'
import { DeclinedDrawing } from './drawings/declined.js'
import { ExpiredDrawing } from './drawings/expired.js'
import { MaintenanceDrawing } from './drawings/maintenance.js'
import { NoAccessDrawing } from './drawings/no-access.js'
import { NoDataDrawing } from './drawings/no-data.js'
import { NotFoundDrawing } from './drawings/not-found.js'
import { OfflineDrawing } from './drawings/offline.js'
import { OnboardingDrawing } from './drawings/onboarding.js'
import { ServerErrorDrawing } from './drawings/server-error.js'
import { SuccessDrawing } from './drawings/success.js'
import { UnavailableDrawing } from './drawings/unavailable.js'
import { UploadingDrawing } from './drawings/uploading.js'
import { Illustration } from './illustration.js'

const meta = {
  title: 'Components/Illustrations/Illustration',
  component: Illustration,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A drawing in a guide frame, with the words that explain it.',
      },
    },
  },
} satisfies Meta<typeof Illustration>

export default meta

type StoryCase = StoryObj<typeof meta>

function story(about: string, drawing: ReactElement, title: string): StoryCase {
  return {
    parameters: { docs: { description: { story: about } } },
    render: (args) => (
      <Illustration {...args}>
        <Illustration.Media>{drawing}</Illustration.Media>
        <Illustration.Title>{title}</Illustration.Title>
      </Illustration>
    ),
  }
}

export const Default: StoryCase = story(
  'A page that is still being built.',
  <BuildingDrawing />,
  'Billing is on the drawing board',
)

export const Soon: StoryCase = story(
  'What is on its way.',
  <ComingSoonDrawing />,
  'Reports are coming soon',
)

export const Unavailable: StoryCase = story(
  'What cannot be reached.',
  <UnavailableDrawing />,
  'We cannot reach the server',
)

export const Missing: StoryCase = story(
  'A page or a record that is not there.',
  <NotFoundDrawing />,
  'This page does not exist',
)

export const CaughtUp: StoryCase = story(
  'Nothing is left to handle.',
  <CaughtUpDrawing />,
  'All caught up',
)

export const ComponentsDrawingCase: StoryCase = story(
  'Measurements and component outlines.',
  <ComponentsDrawing />,
  'Components, measured',
)

export const Declined: StoryCase = story(
  'A payment that was not accepted.',
  <DeclinedDrawing />,
  'The payment was declined',
)

export const Expired: StoryCase = story(
  'A session that needs to be signed in again.',
  <ExpiredDrawing />,
  'Session expired',
)

export const Maintenance: StoryCase = story(
  'Work that is briefly unavailable.',
  <MaintenanceDrawing />,
  'Maintenance in progress',
)

export const NoAccess: StoryCase = story(
  'A person who needs permission.',
  <NoAccessDrawing />,
  'No access',
)

export const NoData: StoryCase = story(
  'A list that has no entries yet.',
  <NoDataDrawing />,
  'No projects yet',
)

export const Offline: StoryCase = story('A connection that dropped.', <OfflineDrawing />, 'Offline')

export const Onboarding: StoryCase = story(
  'A short introduction.',
  <OnboardingDrawing />,
  'A short tour',
)

export const ServerError: StoryCase = story(
  'A request that failed on the server.',
  <ServerErrorDrawing />,
  'The server failed',
)

export const Success: StoryCase = story(
  'A request that was sent.',
  <SuccessDrawing />,
  'Request sent',
)

export const Uploading: StoryCase = story(
  'Files that are being uploaded.',
  <UploadingDrawing />,
  'Uploading files',
)

export const Primitive: StoryCase = story(
  'A drawing of your own, made with Blueprint.',
  <Blueprint width={8} height={4} aria-label="A pill">
    <Blueprint.Shape x={0} y={0} width={8} height={4} radius={2} guides points />
    <Blueprint.Dimension from={[0, -0.75]} to={[8, -0.75]} />
  </Blueprint>,
  'Your own drawing',
)
