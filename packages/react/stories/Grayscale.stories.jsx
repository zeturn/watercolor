import React from 'react'
import Card from '@/components/Card/Card.jsx'
import Input from '@/components/Input/Input.jsx'
import Page from '@/components/Page/Page.jsx'
import Stack from '@/components/Stack/Stack.jsx'
import TextField from '@/components/TextField/TextField.jsx'

export default { title: 'Foundations/Grayscale' }

export const NestedForm = {
  render: () => (
    <Page size="md" className="wc-grayscale-demo">
      <h1>Grayscale surfaces</h1>
      <Card title="Level 1" surfaceLevel={1} size="small">
        <Card title="Level 2" surfaceLevel={2} size="small">
          <Card title="Level 3" surfaceLevel={3} size="small">
            <Card title="Level 4" surfaceLevel={4} size="small">
              <Stack gap="sm">
                <Input label="Username" placeholder="Enter a username" />
                <TextField label="Password" type="password" placeholder="Enter a password" fullWidth />
                <Input label="Managed field" value="Read only" disabled />
              </Stack>
            </Card>
          </Card>
        </Card>
      </Card>
    </Page>
  ),
}
