<script setup lang="ts">
import { ref } from 'vue'
import FileUpload from './FileUpload.vue'

const playgroundFile = ref<File | File[] | null>(null)
const multiple = ref(false)
const accept = ref('*')
const disabled = ref(false)
const loading = ref(false)

const singleFile = ref<File | null>(null)
const multipleFiles = ref<File[]>([])
</script>

<template>
  <Story title="Molecules/FileUpload" icon="lucide:upload-cloud">
    <Variant title="Playground">
      <div class="p-4 max-w-md">
        <FileUpload
          v-model="playgroundFile"
          :multiple="multiple"
          :accept="accept"
          :disabled="disabled"
          :loading="loading"
        />
        <div class="mt-4 text-xs text-gray-500">
          State: {{ Array.isArray(playgroundFile) ? playgroundFile.length + ' files selected' : (playgroundFile ? playgroundFile.name : 'null') }}
        </div>
      </div>
      <template #controls>
        <HstCheckbox v-model="multiple" title="Multiple Files" />
        <HstText v-model="accept" title="Accept (e.g. image/*, .pdf)" />
        <HstCheckbox v-model="disabled" title="Disabled" />
        <HstCheckbox v-model="loading" title="Loading" />
      </template>
    </Variant>

    <Variant title="Single File">
      <div class="p-4 max-w-md">
        <FileUpload
          v-model="singleFile"
          accept=".pdf,.doc,.docx"
        />
      </div>
    </Variant>

    <Variant title="Multiple Files">
      <div class="p-4 max-w-md">
        <FileUpload
          v-model="multipleFiles"
          multiple
          accept="image/*,.pdf"
        />
      </div>
    </Variant>

    <Variant title="Disabled">
      <div class="p-4 max-w-md">
        <FileUpload disabled />
      </div>
    </Variant>
    
    <Variant title="Loading">
      <div class="p-4 max-w-md">
        <FileUpload loading />
      </div>
    </Variant>

  </Story>
</template>

<docs lang="md">
# FileUpload

The `FileUpload` component provides a drag-and-drop zone for uploading files, complete with format and size validation.

## Props
- **modelValue** (`File | File[] | null`): The currently selected file or files.
- **multiple** (`boolean`, optional): Allows multiple file selection. Default is `false`.
- **accept** (`string`, optional): File types to accept (e.g., `'image/*', '.pdf'`). Default is `'*'`.
- **maxSize** (`number`, optional): Maximum file size in bytes. Default is `10MB`.
- **disabled** (`boolean`, optional): Disables the dropzone. Default is `false`.
- **loading** (`boolean`, optional): Displays a loading spinner overlay. Default is `false`.

## Events
- **update:modelValue**: Emitted when files are added or removed.
- **error**: Emitted with an error message string when a file fails validation.
</docs>
