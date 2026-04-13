<script setup lang="ts">
import { useCheckout } from '../../composables/useCheckout'

const { state, updatePayment } = useCheckout()

const formatCardNumber = (value: string) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
  const matches = v.match(/\d{4,16}/g)
  const match = (matches && matches[0]) || ''
  const parts = []
  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4))
  }
  if (parts.length) {
    return parts.join(' ')
  } else {
    return value
  }
}

const formatExpiryDate = (value: string) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
  if (v.length >= 2) {
    return v.substring(0, 2) + ' / ' + v.substring(2, 4)
  }
  return v
}

const formatCVC = (value: string) => {
  return value.replace(/\D/g, '').substring(0, 4)
}

const onUpdate = (field: string, value: string) => {
  updatePayment({ [field]: value })
}

const onCardInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  onUpdate('cardNumber', formatCardNumber(value))
}

const onExpiryInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  onUpdate('expiryDate', formatExpiryDate(value))
}

const onCVCInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  onUpdate('cvc', formatCVC(value))
}
</script>

<template>
  <div>
    <div class="flex items-center gap-3 mb-8">
      <span class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-xs font-bold">03</span>
      <h2 class="text-xl font-bold tracking-tight">
        Payment Information
      </h2>
    </div>

    <div class="bg-surface-container-low p-8 rounded-xl space-y-6">
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
          Card Number
        </label>
        <div class="relative">
          <input
            type="text"
            placeholder="0000 0000 0000 0000"
            :value="state.payment.cardNumber"
            maxlength="19"
            class="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 transition-colors duration-300"
            @input="onCardInput"
          >
          <span class="absolute right-0 top-3 material-symbols-outlined text-outline-variant">credit_card</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-8">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
            Expiry Date
          </label>
          <input
            type="text"
            placeholder="MM / YY"
            :value="state.payment.expiryDate"
            maxlength="7"
            class="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 transition-colors duration-300"
            @input="onExpiryInput"
          >
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
            CVC
          </label>
          <input
            type="text"
            placeholder="123"
            :value="state.payment.cvc"
            maxlength="4"
            class="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 transition-colors duration-300"
            @input="onCVCInput"
          >
        </div>
      </div>
    </div>
  </div>
</template>
