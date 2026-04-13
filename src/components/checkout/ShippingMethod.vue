<script setup lang="ts">
import { useCheckout } from '../../composables/useCheckout'

const { state, setShippingMethod } = useCheckout();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

const methods = [
  {
    id: "standard",
    name: "Standard Logistics",
    description: "4-7 business days",
    price: 25.0,
  },
  {
    id: "priority",
    name: "Priority Courier",
    description: "Next-day white-glove delivery",
    price: 85.0,
  },
] as const;

const onSelect = (methodId: "standard" | "priority") => {
  setShippingMethod(methodId);
};
</script>

<template>
  <div>
    <div class="flex items-center gap-3 mb-8">
      <span
        class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-xs font-bold"
      >02</span>
      <h2 class="text-xl font-bold tracking-tight">
        Shipping Method
      </h2>
    </div>

    <div class="space-y-4">
      <label
        v-for="method in methods"
        :key="method.id"
        class="flex items-center justify-between p-5 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-surface-container transition-colors group"
        :class="{
          'border-2 border-primary': state.shippingMethod === method.id,
        }"
      >
        <div class="flex items-center gap-4">
          <input
            type="radio"
            name="shipping"
            :checked="state.shippingMethod === method.id"
            class="text-primary focus:ring-primary w-5 h-5 border-outline-variant"
            @change="onSelect(method.id)"
          >
          <div>
            <span class="block font-bold text-sm">{{ method.name }}</span>
            <span class="text-xs text-on-surface-variant">{{
              method.description
            }}</span>
          </div>
        </div>
        <span class="font-bold text-sm">{{ formatPrice(method.price) }}</span>
      </label>
    </div>
  </div>
</template>
