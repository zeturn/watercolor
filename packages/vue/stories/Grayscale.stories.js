import Card from '../src/components/Card/Card.vue'
import Input from '../src/components/Input/Input.vue'
import Page from '../src/components/Page/Page.vue'
import Stack from '../src/components/Stack/Stack.vue'
import TextField from '../src/components/TextField/TextField.vue'

export default { title: 'Foundations/Grayscale' }

export const NestedForm = {
  render: () => ({
    components: { Card, Input, Page, Stack, TextField },
    template: `
      <Page size="md" class="wc-grayscale-demo">
        <h1>Grayscale surfaces</h1>
        <Card title="Level 1" :surface-level="1" size="small">
          <Card title="Level 2" :surface-level="2" size="small">
            <Card title="Level 3" :surface-level="3" size="small">
              <Card title="Level 4" :surface-level="4" size="small">
                <Stack gap="sm">
                  <Input label="Username" placeholder="Enter a username" />
                  <TextField label="Password" type="password" placeholder="Enter a password" full-width />
                  <Input label="Managed field" model-value="Read only" disabled />
                </Stack>
              </Card>
            </Card>
          </Card>
        </Card>
      </Page>
    `,
  }),
}
