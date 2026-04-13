<script setup lang="ts">
import { useCheckout } from '../../composables/useCheckout'

const { state, getSubtotal, getShippingCost, getTax, getTotal } = useCheckout()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}
</script>

<template>
  <div class="sticky top-24">
    <div class="bg-surface-container-lowest rounded-xl overflow-hidden p-8 border border-outline-variant/10">
      <h2 class="text-lg font-bold tracking-tight mb-8">
        Order Summary
      </h2>
      <div class="space-y-8 mb-12">
        <!-- Cart Items -->
        <div
          v-for="item in state.cart"
          :key="item.id"
          class="flex gap-6 items-start"
        >
          <div class="w-24 h-24 bg-surface-container rounded-lg overflow-hidden shrink-0">
            <img
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover"
            >
          </div>
          <div class="grow">
            <div class="flex justify-between items-start">
              <h3 class="font-bold text-sm leading-tight">
                {{ item.name }}
              </h3>
              <span class="font-bold text-sm">{{ formatPrice(item.price) }}</span>
            </div>
            <p class="text-xs text-on-surface-variant mt-1">
              {{ item.variant }}
            </p>
            <p class="text-xs text-on-surface-variant">
              Qty: {{ item.quantity }}
            </p>
          </div>
        </div>
      </div>

      <!-- Price Breakdown -->
      <div class="border-t border-outline-variant/20 pt-8 space-y-4">
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">Subtotal</span>
          <span class="font-medium">{{ formatPrice(getSubtotal) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">Shipping</span>
          <span class="font-medium">{{ formatPrice(getShippingCost) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-on-surface-variant">Taxes</span>
          <span class="font-medium">{{ formatPrice(getTax) }}</span>
        </div>
        <div class="flex justify-between pt-4 text-lg font-bold tracking-tight">
          <span>Total</span>
          <span class="text-primary">{{ formatPrice(getTotal) }}</span>
        </div>
      </div>

      <!-- Additional Context -->
      <div class="mt-8 p-6 bg-tertiary-fixed rounded-lg flex items-start gap-4">
        <span class="material-symbols-outlined text-on-tertiary-fixed">auto_awesome</span>
        <p class="text-xs leading-relaxed text-on-tertiary-fixed">
          <strong>Architect's Note:</strong> Your selection includes handcrafted elements. Standard shipping ensures careful handling of fragile geometries.
        </p>
      </div>
    </div>
  </div>
</template>
