<script setup lang="ts">
import { useCheckout } from '../../composables/useCheckout'

const { state, updateShipping } = useCheckout()

const fields = [
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'curator@studio.com',
    class: 'col-span-full'
  },
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Julian Vane',
    class: 'col-span-full'
  },
  {
    id: 'streetAddress',
    label: 'Street Address',
    type: 'text',
    placeholder: '12 Modernist Way',
    class: 'col-span-full'
  },
  {
    id: 'city',
    label: 'City',
    type: 'text',
    placeholder: 'Copenhagen',
    class: 'col-span-1'
  },
  {
    id: 'zipCode',
    label: 'Zip Code',
    type: 'text',
    placeholder: '10115',
    class: 'col-span-1'
  }
]

const onUpdate = (field: string, value: string) => {
  updateShipping({ [field]: value })
}
</script>

<template>
  <div>
    <div class="flex items-center gap-3 mb-8">
      <span class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-xs font-bold">01</span>
      <h2 class="text-xl font-bold tracking-tight">
        Shipping Details
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="field in fields"
        :key="field.id"
        :class="field.class"
      >
        <label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
          {{ field.label }}
        </label>
        <input
          :type="field.type"
          :placeholder="field.placeholder"
          :value="state.shipping[field.id as keyof typeof state.shipping]"
          class="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 transition-colors duration-300"
          @input="onUpdate(field.id, ($event.target as HTMLInputElement).value)"
        >
      </div>
    </div>
  </div>
</template>
