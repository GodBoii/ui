import { B, C, Col, Panel, Row, times } from '../pieces.tsx'
import type { Sketches } from '../types.ts'
const Branch = ({ active = false }: { active?: boolean }) => (
  <Col gap={8}>
    {times(3).map((i) => (
      <Row
        key={i}
        gap={8}
        className={i === 0 ? 'sketch-sort-down' : 'sketch-sort-up'}
        style={{ paddingInlineStart: i * 14 }}
      >
        <C s={7} />
        <B w={78 - i * 10} ink={active && i === 1} />
      </Row>
    ))}
  </Col>
)
export const editor: Sketches = {
  'drag-drop': () => (
    <Row gap={10}>
      <Panel className="sketch-bob">
        <B w={40} ink />
      </Panel>
      <Panel w={64}>
        <B />
      </Panel>
    </Row>
  ),
  'drop-indicator': () => (
    <Col w={110} gap={8}>
      <B />
      <B h={2} ink />
      <B />
    </Col>
  ),
  'sortable-tree': () => <Branch />,
  'layer-tree': () => <Branch active />,
  'sortable-grid': () => (
    <Col gap={6}>
      {times(2).map((i) => (
        <Row key={i} gap={6}>
          <B
            w={50}
            h={28}
            r="sm"
            ink={i === 0}
            className={i === 0 ? 'sketch-sort-down' : 'sketch-sort-up'}
          />
          <B w={50} h={28} r="sm" />
        </Row>
      ))}
    </Col>
  ),
  'sortable-group': () => (
    <Row gap={8}>
      {times(2).map((i) => (
        <Panel key={i}>
          <Col gap={6}>
            <B w={46} />
            <B w={46} ink={i === 1} className="sketch-bob" />
          </Col>
        </Panel>
      ))}
    </Row>
  ),
  'selection-area': () => (
    <span className="sketch__screen sketch__dotted sketch-pan">
      <Panel w={68}>
        <B ink />
      </Panel>
    </span>
  ),
  'selection-box': () => (
    <Panel w={92}>
      <B h={38} r="sm" />
    </Panel>
  ),
  transform: () => (
    <Panel className="sketch-tilt">
      <Row gap={8}>
        <C s={8} ink />
        <B w={72} />
        <C s={8} ink />
      </Row>
    </Panel>
  ),
  'snap-guides': () => (
    <Row gap={8}>
      <B w={2} h={80} ink />
      <B w={64} h={42} r="sm" />
      <B w={2} h={80} ink />
    </Row>
  ),
  ruler: () => (
    <Row gap={6}>
      {times(17).map((i) => (
        <B key={i} w={2} h={i % 4 === 0 ? 24 : 10} ink={i % 4 === 0} />
      ))}
    </Row>
  ),
  connection: () => (
    <Row gap={0}>
      <C s={10} ink />
      <B w={108} h={2} />
      <C s={10} ink />
    </Row>
  ),
  'connection-handle': () => (
    <Row gap={3}>
      <Panel w={70}>
        <B />
      </Panel>
      <C s={12} ink className="sketch-pop" />
    </Row>
  ),
  'component-palette': () => (
    <Col gap={6}>
      {times(3).map((i) => (
        <Row key={i} gap={6}>
          <B w={14} h={14} r="sm" />
          <B w={84} className="sketch-fill" />
        </Row>
      ))}
    </Col>
  ),
  inspector: () => (
    <Panel>
      <Col gap={8} className="sketch-unfold">
        {times(3).map((i) => (
          <Row key={i} gap={10}>
            <B w={44} />
            <B w={58} h={15} r="sm" />
          </Row>
        ))}
      </Col>
    </Panel>
  ),
}
