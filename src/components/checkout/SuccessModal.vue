<script setup lang="ts">
import { useCheckout } from '../../composables/useCheckout'

const { resetCheckout, setSuccess } = useCheckout()

const emit = defineEmits(['close'])

const handleClose = () => {
  resetCheckout()
  setSuccess(false)
  emit('close')
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <!-- Backdrop -->
    <div
      class="absolute inset-0 bg-on-surface/50 backdrop-blur-sm"
      @click="handleClose"
    />

    <!-- Modal -->
    <div class="relative bg-surface-container-lowest rounded-2xl p-12 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
      <div class="text-center">
        <!-- Success Icon -->
        <div class="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <span class="material-symbols-outlined text-4xl text-emerald-600">check_circle</span>
        </div>

        <h2 class="text-2xl font-bold tracking-tight text-on-surface mb-2">
          Order Confirmed!
        </h2>
        <p class="text-on-surface-variant mb-8">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>

        <div class="bg-surface-container rounded-xl p-6 mb-8">
          <div class="flex justify-between items-center mb-4">
            <span class="text-sm text-on-surface-variant">Order Number</span>
            <span class="font-bold">#ORD-{{ Date.now().toString().slice(-6) }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-sm text-on-surface-variant">Estimated Delivery</span>
            <span class="font-bold">4-7 Business Days</span>
          </div>
        </div>

        <p class="text-xs text-on-surface-variant mb-8">
          A confirmation email has been sent to your email address.
        </p>

        <button
          class="w-full primary-gradient text-on-primary font-bold py-4 rounded-lg active:scale-95 transition-all shadow-lg"
          @click="handleClose"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  </div>
</template>
