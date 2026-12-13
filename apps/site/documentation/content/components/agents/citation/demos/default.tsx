import { Citation } from '@dotm4x/ui'

export default function Default() {
  return (
    <p style={{ maxWidth: '28rem', lineHeight: 1.6, margin: 0 }}>
      The company grew twelve percent last year{' '}
      <Citation
        description="Revenue grew 12% over the year, driven by the new plans."
        href="https://www.example.com/annual-report"
        index={1}
        title="Annual report"
      />{' '}
      and plans to open two new offices{' '}
      <Citation
        description="Offices in Lisbon and Montevideo."
        href="https://www.example.com/press"
        index={2}
        title="Press release"
      />
      .
    </p>
  )
}
