import { AlertDialog, Button, Dialog, Paragraph, Stack } from '@dotm4x/ui'

export default function Nested() {
  return (
    <Dialog>
      <Dialog.Trigger variant="outline">Workspace settings</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Workspace settings</Dialog.Title>
          <Dialog.Description>
            Manage the workspace before changing who can access it.
          </Dialog.Description>
        </Dialog.Header>
        <Stack gap={2}>
          <Paragraph>
            This workspace is private. Removing it also deletes its settings and members.
          </Paragraph>
          <AlertDialog>
            <AlertDialog.Trigger>
              <Button variant="danger">Remove workspace</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content>
              <AlertDialog.Header>
                <AlertDialog.Title>Remove this workspace?</AlertDialog.Title>
                <AlertDialog.Description>
                  The workspace, its settings, and its permissions are deleted. This cannot be
                  undone.
                </AlertDialog.Description>
              </AlertDialog.Header>
              <AlertDialog.Footer>
                <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
                <AlertDialog.Action variant="danger">Remove workspace</AlertDialog.Action>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        </Stack>
        <Dialog.Footer>
          <Dialog.Close variant="outline">Close</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}
