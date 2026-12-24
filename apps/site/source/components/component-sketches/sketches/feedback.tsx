import { Fragment } from 'react'

import { B, Btn, C, Col, Lines, Mark, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

export const feedback: Sketches = {
  banner: () => (
    <span className="sketch__screen">
      <Row gap={8} className="sketch__bar sketch__bar--top sketch__bar--ink sketch-drop">
        <B w={80} />
        <Mark d="x" />
      </Row>
      <Col gap={6} style={{ padding: 10 }}>
        <Lines of={['60%', '85%', '70%']} />
      </Col>
    </span>
  ),
  callout: () => (
    <Panel w={150} className="sketch__callout">
      <Row gap={8} style={{ alignItems: 'flex-start' }}>
        <C s={12} ink className="sketch-pop" />
        <Col gap={6}>
          <B w={60} ink />
          <Lines of={['100%', '70%']} />
        </Col>
      </Row>
    </Panel>
  ),
  countdown: () => (
    <Row gap={5} w={150} style={{ alignItems: 'flex-start' }}>
      {times(3).map((unit) => (
        <Fragment key={unit}>
          {unit > 0 && (
            <Col gap={4} style={{ paddingBlockStart: 4 }}>
              <C s={3} ink />
              <C s={3} ink />
            </Col>
          )}
          <Col gap={5} w={32} style={{ alignItems: 'center' }}>
            <span className="sketch__roll sketch__roll--tall">
              <span className={`sketch-count sketch-delay-${String(unit * 2)}`}>
                <B w={16} h={20} r="xs" ink />
                <B w={16} h={20} r="xs" />
                <B w={16} h={20} r="xs" ink />
              </span>
            </span>
            <B w={18} h={4} />
          </Col>
        </Fragment>
      ))}
    </Row>
  ),
  empty: () => (
    <Col gap={7} w="auto" style={{ alignItems: 'center' }}>
      <span className="sketch__drop sketch-bob" style={{ inlineSize: 40, blockSize: 34 }} />
      <B w={70} ink />
      <B w={96} />
      <Btn w={44} />
    </Col>
  ),
  meter: () => (
    <Col gap={8} w={140}>
      <Row style={{ justifyContent: 'space-between' }}>
        <B w={46} ink />
        <B w={22} />
      </Row>
      <Row gap={3}>
        {[true, true, true, false, false].map((on, part) => (
          <B key={part} h={8} r="xs" ink={on} className={part === 3 ? 'sketch-fill' : ''} />
        ))}
      </Row>
    </Col>
  ),
  'meter-ring': () => (
    <Col gap={7} w="auto" style={{ alignItems: 'center' }}>
      <svg className="sketch__meter-ring" viewBox="0 0 44 44">
        <circle className="sketch__meter-ring-track" cx="22" cy="22" r="16" />
        <circle
          className="sketch__meter-ring-arc sketch-meter-ring"
          cx="22"
          cy="22"
          r="16"
          pathLength={100}
        />
      </svg>
      <B w={42} ink />
    </Col>
  ),
  progress: () => (
    <Col gap={8} w={140}>
      <B w={52} ink />
      <span className="sketch__slider" style={{ blockSize: 8 }}>
        <B h={8} />
        <B h={8} ink className="sketch__range sketch-progress" />
      </span>
    </Col>
  ),
  skeleton: () => (
    <Row gap={10} w={140}>
      <C s={30} className="sketch-pulse" />
      <Col gap={7}>
        <B w="90%" className="sketch-pulse" />
        <B w="60%" className="sketch-pulse" />
      </Col>
    </Row>
  ),
  spinner: () => (
    <svg className="sketch__spinner sketch-spin" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="12" />
      <path d="M16 4a12 12 0 0 1 12 12" />
    </svg>
  ),
  toast: () => (
    <span className="sketch__screen" style={{ justifyContent: 'flex-end', alignItems: 'flex-end' }}>
      <Panel w={110} className="sketch-toast" style={{ margin: 8 }}>
        <Row gap={6}>
          <C s={10} ink />
          <B w={54} ink />
        </Row>
        <B w={80} />
      </Panel>
    </span>
  ),
}
