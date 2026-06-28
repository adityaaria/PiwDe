<script setup lang="ts">
import { ref } from 'vue'
import Modal from '../../organisms/Modal/Modal.vue'
import Button from '../../atoms/Button/Button.vue'
import FormGroup from '../../molecules/FormGroup/FormGroup.vue'
import Input from '../../atoms/Input/Input.vue'
import { AlertTriangle } from 'lucide-vue-next'

const showDeleteModal = ref(false)
const showFormModal = ref(false)
</script>

<template>
  <Story title="Playbook/Patterns/Modal Patterns" :layout="{ type: 'single', iframe: true }">
    <Variant title="Modal Types">
      <div class="p-12 min-h-[400px]">
        <div class="flex gap-4">
          <Button variant="danger" @click="showDeleteModal = true">Trigger Destructive Modal</Button>
          <Button variant="primary" @click="showFormModal = true">Trigger Form Modal</Button>
        </div>

        <!-- Destructive Modal -->
        <Modal v-model="showDeleteModal" size="sm" persistent>
          <div class="flex flex-col items-center text-center pt-4">
            <div class="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle class="w-6 h-6" />
            </div>
            <h3 class="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Delete Project?</h3>
            <p class="text-sm text-[var(--color-text-secondary)]">
              Are you sure you want to delete this project? All of your data will be permanently removed. This action cannot be undone.
            </p>
          </div>
          <template #footer>
            <div class="flex gap-3 w-full">
              <Button class="flex-1" variant="secondary" @click="showDeleteModal = false">Cancel</Button>
              <Button class="flex-1" variant="danger" @click="showDeleteModal = false">Yes, delete project</Button>
            </div>
          </template>
        </Modal>

        <!-- Form Modal -->
        <Modal v-model="showFormModal" size="md" title="Invite Team Member">
          <div class="space-y-4 py-2">
            <p class="text-sm text-[var(--color-text-secondary)] mb-4">
              Send an invitation link to a colleague to join this workspace.
            </p>
            <FormGroup label="Email Address" required>
              <Input type="email" placeholder="colleague@example.com" />
            </FormGroup>
            <FormGroup label="Role">
              <div class="border border-[var(--color-border)] rounded-md p-3 text-sm text-[var(--color-text-secondary)] bg-[var(--color-surface-page)]">
                Select component placeholder
              </div>
            </FormGroup>
          </div>
          <template #footer>
            <Button variant="secondary" @click="showFormModal = false">Cancel</Button>
            <Button variant="primary" @click="showFormModal = false">Send Invite</Button>
          </template>
        </Modal>
      </div>
    </Variant>
  </Story>
</template>
