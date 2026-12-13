import { B, Btn, C, Col, Field, Row } from '../pieces.tsx'
import type { Sketches } from '../types.ts'

export const chat: Sketches = {
  composer: () => (
    <Col gap={8} w="82%">
      <B w="40%" className="sketch-reveal" />
      <Field>
        <B w="50%" />
      </Field>
      <Row gap={6} style={{ justifyContent: 'flex-end' }}>
        <Btn w={20} className="sketch-pop sketch-delay-3" />
      </Row>
    </Col>
  ),
  conversation: () => (
    <Col gap={7} w="82%">
      <B w="55%" className="sketch-reveal" />
      <B w="45%" ink className="sketch-reveal sketch-delay-3" style={{ alignSelf: 'flex-end' }} />
      <B w="65%" className="sketch-reveal sketch-delay-6" />
    </Col>
  ),
  typing: () => (
    <Row gap={6} style={{ alignItems: 'center' }}>
      <C s={8} ink className="sketch-pop" />
      <C s={8} ink className="sketch-pop sketch-delay-3" />
      <C s={8} ink className="sketch-pop sketch-delay-6" />
    </Row>
  ),
  message: () => (
    <Row gap={8} w="82%" style={{ alignItems: 'flex-start' }}>
      <C s={16} />
      <Col gap={6} w="100%">
        <B w="30%" className="sketch-reveal" />
        <B w="90%" ink className="sketch-reveal sketch-delay-3" />
      </Col>
    </Row>
  ),
}
