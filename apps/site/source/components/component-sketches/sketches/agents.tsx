import { B, Btn, C, Col, Lines, Mark, Panel, Row } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

const Entry = ({
  delay = 0,
  ink = false,
  w = 60,
}: {
  delay?: number
  ink?: boolean
  w?: number
}) => (
  <Row
    gap={6}
    style={{ alignItems: 'center' }}
    className={`sketch-reveal sketch-delay-${String(delay)}`}
  >
    <C s={9} ink={ink} />
    <B w={w} ink={ink} />
  </Row>
)

export const agents: Sketches = {
  approval: () => (
    <Panel w="78%" gap={7}>
      <B w="55%" ink />
      <B w="80%" />
      <Row gap={6} style={{ justifyContent: 'flex-end' }}>
        <Btn ink={false} w={30} />
        <Btn w={30} className="sketch-pop sketch-delay-3" />
      </Row>
    </Panel>
  ),
  checkpoint: () => (
    <Row gap={6} w="82%" style={{ alignItems: 'center' }}>
      <B w="100%" h={2} />
      <C s={10} ink className="sketch-pop" />
      <B w="100%" h={2} />
    </Row>
  ),
  citation: () => (
    <Row gap={5} w="78%" style={{ alignItems: 'center' }}>
      <B w="55%" />
      <B w={16} h={12} ink className="sketch-pop" />
      <B w="25%" />
    </Row>
  ),
  'context-meter': () => (
    <Col gap={6} w="78%">
      <B w="100%" h={6} />
      <B w="60%" h={6} ink className="sketch-reveal" />
      <B w="40%" />
    </Col>
  ),
  diff: () => (
    <Panel w="78%" gap={4}>
      <B w="70%" />
      <B w="60%" ink className="sketch-reveal" />
      <B w="55%" className="sketch-reveal sketch-delay-3" />
      <B w="75%" />
    </Panel>
  ),
  'model-picker': () => (
    <Row gap={6} w="70%" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <B w="55%" ink className="sketch-reveal" />
      <Mark d="down" className="sketch-pop sketch-delay-3" />
    </Row>
  ),
  plan: () => (
    <Panel w="78%" gap={7}>
      <Row gap={6} style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <B w="50%" ink />
        <B w="16%" />
      </Row>
      <B w="100%" h={4} />
      <B w="85%" className="sketch-reveal" />
      <B w="70%" className="sketch-reveal sketch-delay-3" />
    </Panel>
  ),
  questionnaire: () => (
    <Panel w="78%" gap={7}>
      <B w="55%" ink />
      <Row gap={6} style={{ alignItems: 'center' }}>
        <C s={8} ink className="sketch-pop" />
        <B w="60%" />
      </Row>
      <Row gap={6} style={{ alignItems: 'center' }}>
        <C s={8} />
        <B w="45%" />
      </Row>
      <Row style={{ justifyContent: 'flex-end' }}>
        <Btn w={30} />
      </Row>
    </Panel>
  ),
  reasoning: () => (
    <Col gap={6} w="78%">
      <Row gap={6} style={{ alignItems: 'center' }}>
        <C s={9} ink className="sketch-pop" />
        <B w="45%" ink />
      </Row>
      <Lines of={['90%', '70%']} />
    </Col>
  ),
  'run-status': () => (
    <Row gap={8} w="78%" style={{ alignItems: 'center' }}>
      <C s={10} ink className="sketch-pop" />
      <B w="40%" ink />
      <B w="18%" />
    </Row>
  ),
  sources: () => (
    <Col gap={6} w="78%">
      <Row gap={6} style={{ alignItems: 'center' }}>
        <C s={9} ink />
        <B w="45%" ink />
      </Row>
      <B w="80%" className="sketch-reveal" />
      <B w="65%" className="sketch-reveal sketch-delay-3" />
    </Col>
  ),
  steps: () => (
    <Col gap={7} w="78%">
      <Entry ink w={60} />
      <Entry delay={3} w={50} />
      <Entry delay={6} w={40} />
    </Col>
  ),
  'terminal-output': () => (
    <Panel w="78%" gap={5}>
      <B w="30%" />
      <B w="70%" ink className="sketch-reveal" />
      <B w="50%" className="sketch-reveal sketch-delay-3" />
    </Panel>
  ),
  'tool-call': () => (
    <Panel w="78%" gap={6}>
      <Row gap={6} style={{ alignItems: 'center' }}>
        <C s={9} ink className="sketch-pop" />
        <B w="40%" ink />
      </Row>
      <B w="85%" />
    </Panel>
  ),
  trace: () => (
    <Col gap={7} w="78%">
      <Entry ink w={55} />
      <Entry delay={3} w={65} />
    </Col>
  ),
}
