import { Composer, DropdownMenu } from '@dotm4x/ui'
import { useRef, useState } from 'react'

export default function Attachments() {
  const [files, setFiles] = useState<string[]>(['report-q1.pdf'])
  const picker = useRef<HTMLInputElement>(null)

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
          <DropdownMenu>
            <DropdownMenu.Trigger>
              <Composer.Add />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side="top">
              <DropdownMenu.Item
                onClick={() => {
                  picker.current?.click()
                }}
              >
                Upload files
              </DropdownMenu.Item>
              <DropdownMenu.Item>Take a screenshot</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
          <input
            ref={picker}
            hidden
            multiple
            type="file"
            onChange={(event) => {
              const chosen = Array.from(event.currentTarget.files ?? []).map((file) => file.name)

              setFiles([...files, ...chosen])
              event.currentTarget.value = ''
            }}
          />
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
