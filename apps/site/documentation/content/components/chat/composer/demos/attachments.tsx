import { Composer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Attachments() {
  const [files, setFiles] = useState<string[]>(['report-q1.pdf'])

  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Composer
        allowEmpty={files.length > 0}
        onSubmit={() => {
          setFiles([])
        }}
      >
        {files.length > 0 && (
          <Composer.Attachments aria-label="Attachments">
            {files.map((name) => (
              <Composer.Attachment
                key={name}
                name={name}
                onRemove={() => {
                  setFiles(files.filter((file) => file !== name))
                }}
              />
            ))}
          </Composer.Attachments>
        )}
        <Composer.Input />
        <Composer.Actions>
          <Composer.Attach
            onFiles={(chosen) => {
              setFiles([...files, ...chosen.map((file) => file.name)])
            }}
          />
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
