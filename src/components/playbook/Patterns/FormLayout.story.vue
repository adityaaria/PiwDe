<script setup lang="ts">
import FormGroup from '../../molecules/FormGroup/FormGroup.vue'
import Input from '../../atoms/Input/Input.vue'
import Select from '../../molecules/Select/Select.vue'
import Textarea from '../../atoms/Textarea/Textarea.vue'
import Button from '../../atoms/Button/Button.vue'
import Card from '../../organisms/Card/Card.vue'

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' }
]
</script>

<template>
  <Story title="Playbook/Patterns/Form Layout" :layout="{ type: 'single', iframe: true }">
    <Variant title="Standard Form">
      <div class="p-8 max-w-2xl mx-auto bg-[var(--color-surface-page)] min-h-screen">
        <div class="mb-8">
          <h1 class="text-2xl font-semibold text-[var(--color-text-primary)]">Create User</h1>
          <p class="text-[var(--color-text-secondary)] mt-1">Fill out the details to invite a new team member.</p>
        </div>

        <Card variant="default" padding="none">
          <div class="p-6 space-y-6">
            <!-- 2 Column Grid for related short fields -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormGroup label="First Name" required>
                <Input placeholder="Jane" />
              </FormGroup>
              <FormGroup label="Last Name" required>
                <Input placeholder="Doe" />
              </FormGroup>
            </div>

            <FormGroup label="Email Address" required hint="We'll send an invite link to this email.">
              <Input type="email" placeholder="jane@example.com" />
            </FormGroup>

            <FormGroup label="Role" required>
              <Select :options="roleOptions" placeholder="Select a role" />
            </FormGroup>

            <FormGroup label="Welcome Message">
              <Textarea placeholder="Write a brief welcome message..." auto-resize :rows="2" />
            </FormGroup>
          </div>
          
          <template #footer>
            <div class="flex justify-end gap-3">
              <Button variant="secondary">Cancel</Button>
              <Button variant="primary">Send Invite</Button>
            </div>
          </template>
        </Card>
      </div>
    </Variant>
  </Story>
</template>
