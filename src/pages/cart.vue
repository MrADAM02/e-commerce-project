<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { computed } from "vue";
import { useCheckout } from "../composables/useCheckout";
import type { Router } from "vue-router";
import { useRouter } from "vue-router";

const router: Router = useRouter();

const { state, getSubtotal, getShippingCost, getTax, getTotal } = useCheckout();

useHead({
  title: "Shopping Cart | Architect Merchant",
  meta: [
    {
      name: "description",
      content: "Review your selected architectural pieces before checkout.",
    },
  ],
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

const updateQuantity = (itemId: string, delta: number) => {
  const item = state.value.cart.find((i: { id: string }) => i.id === itemId);
  if (item) {
    const newQuantity = item.quantity + delta;
    if (newQuantity < 1) {
      // Remove item if quantity goes below 1
      state.value.cart = state.value.cart.filter(
        (i: { id: string }) => i.id !== itemId,
      );
    } else {
      item.quantity = newQuantity;
    }
  }
};

const removeItem = (itemId: string) => {
  state.value.cart = state.value.cart.filter(
    (i: { id: string }) => i.id !== itemId,
  );
};

const itemCount = computed(() => {
  return state.value.cart.reduce(
    (sum: number, item: { quantity: number }) => sum + item.quantity,
    0,
  );
});

const continueShopping = () => {
  router.push("/catalog");
};

const proceedToCheckout = () => {
  router.push("/checkout");
};
</script>

<template>
  <div class="min-h-screen bg-surface text-on-surface antialiased">

    <!-- Main Content -->
    <main class="pt-16 pb-24 px-8 max-w-7xl mx-auto">
      <!-- Header -->
      <header class="mb-16">
        <h1 class="text-4xl font-extrabold tracking-tight text-indigo-950 mb-2">
          Shopping Cart
        </h1>
        <p class="text-on-surface-variant font-body">
          {{ itemCount }} {{ itemCount === 1 ? "item" : "items" }} in your cart
        </p>
      </header>

      <!-- Empty Cart State -->
      <div v-if="state.cart.length === 0" class="text-center py-24">
        <span
          class="material-symbols-outlined text-6xl text-outline-variant mb-6"
        >
          shopping_cart
        </span>
        <h2 class="text-2xl font-bold text-on-surface mb-4">
          Your cart is empty
        </h2>
        <p class="text-on-surface-variant mb-8 max-w-md mx-auto">
          Discover our curated collection of architectural pieces and add
          something special to your space.
        </p>
        <RouterLink
          to="/catalog"
          class="inline-flex items-center gap-3 bg-primary hover:bg-primary-container text-on-primary font-bold py-4 px-8 rounded-xl active:scale-[0.98] transition-all"
        >
          Explore Collections
          <span class="material-symbols-outlined">arrow_forward</span>
        </RouterLink>
      </div>

      <!-- Cart Content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <!-- Cart Items List -->
        <section class="lg:col-span-7">
          <div class="space-y-6">
            <div
              v-for="item in state.cart"
              :key="item.id"
              class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 flex flex-col sm:flex-row gap-6 items-start sm:items-center transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <!-- Product Image -->
              <RouterLink
                :to="`/product/${item.id}`"
                class="w-full sm:w-32 h-32 bg-surface-container rounded-lg overflow-hidden shrink-0 block"
              >
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </RouterLink>

              <!-- Product Details -->
              <div class="flex-1 min-w-0">
                <RouterLink
                  :to="`/product/${item.id}`"
                  class="font-bold text-lg text-on-surface hover:text-primary transition-colors line-clamp-1"
                >
                  {{ item.name }}
                </RouterLink>
                <p class="text-sm text-on-surface-variant mt-1">
                  {{ item.variant }}
                </p>
                <div class="mt-4 flex items-center gap-4">
                  <!-- Quantity Controls -->
                  <div
                    class="flex items-center gap-2 bg-surface-container rounded-lg"
                  >
                    <button
                      class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors active:scale-95"
                      aria-label="Decrease quantity"
                      @click="updateQuantity(item.id, -1)"
                    >
                      <span class="material-symbols-outlined text-sm"
                        >remove</span
                      >
                    </button>
                    <span class="w-8 text-center font-medium text-sm">{{
                      item.quantity
                    }}</span>
                    <button
                      class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors active:scale-95"
                      aria-label="Increase quantity"
                      @click="updateQuantity(item.id, 1)"
                    >
                      <span class="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Price & Actions -->
              <div
                class="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 w-full sm:w-auto justify-between sm:justify-start"
              >
                <span class="text-xl font-bold text-on-surface">{{
                  formatPrice(item.price * item.quantity)
                }}</span>
                <button
                  class="text-on-surface-variant hover:text-error transition-colors p-2 rounded-lg hover:bg-error-container/10 active:scale-95"
                  aria-label="Remove item"
                  @click="removeItem(item.id)"
                >
                  <span class="material-symbols-outlined text-sm">delete</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Continue Shopping -->
          <div class="mt-8">
            <button
              class="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              @click="continueShopping"
            >
              <span class="material-symbols-outlined">arrow_back</span>
              Continue Shopping
            </button>
          </div>
        </section>

        <!-- Order Summary Sidebar -->
        <aside class="lg:col-span-5">
          <div
            class="bg-surface-container-lowest rounded-xl overflow-hidden p-8 border border-outline-variant/10 sticky top-24"
          >
            <h2 class="text-lg font-bold tracking-tight mb-8">Order Summary</h2>

            <!-- Items Preview -->
            <div class="space-y-4 mb-8 pb-8 border-b border-outline-variant/20">
              <div
                v-for="item in state.cart"
                :key="item.id"
                class="flex gap-4 items-center"
              >
                <div
                  class="w-16 h-16 bg-surface-container rounded-lg overflow-hidden shrink-0"
                >
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-sm text-on-surface line-clamp-1">
                    {{ item.name }}
                  </p>
                  <p class="text-xs text-on-surface-variant">
                    Qty: {{ item.quantity }}
                  </p>
                </div>
                <span class="font-medium text-sm">{{
                  formatPrice(item.price * item.quantity)
                }}</span>
              </div>
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-4 mb-8">
              <div class="flex justify-between text-sm">
                <span class="text-on-surface-variant">Subtotal</span>
                <span class="font-medium">{{ formatPrice(getSubtotal) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-on-surface-variant">Shipping</span>
                <span class="font-medium">{{
                  formatPrice(getShippingCost)
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-on-surface-variant">Taxes</span>
                <span class="font-medium">{{ formatPrice(getTax) }}</span>
              </div>
              <div
                class="flex justify-between pt-4 text-lg font-bold tracking-tight border-t border-outline-variant/20"
              >
                <span>Total</span>
                <span class="text-primary">{{ formatPrice(getTotal) }}</span>
              </div>
            </div>

            <!-- Checkout Button -->
            <button
              class="w-full primary-gradient text-on-primary font-bold py-4 rounded-xl hover:opacity-90 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group"
              @click="proceedToCheckout"
            >
              Proceed to Checkout
              <span
                class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform"
                >arrow_forward</span
              >
            </button>

            <!-- Trust Badges -->
            <div
              class="mt-6 flex items-center justify-center gap-6 text-xs text-on-surface-variant"
            >
              <div class="flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">security</span>
                Secure checkout
              </div>
              <div class="flex items-center gap-1">
                <span class="material-symbols-outlined text-sm"
                  >local_shipping</span
                >
                Free shipping over $500
              </div>
            </div>

            <!-- Architect's Note -->
            <div
              class="mt-8 p-6 bg-tertiary-fixed rounded-lg flex items-start gap-4"
            >
              <span
                class="material-symbols-outlined text-on-tertiary-fixed text-sm"
                >auto_awesome</span
              >
              <p class="text-xs leading-relaxed text-on-tertiary-fixed">
                <strong>Architect's Note:</strong> Each piece in your selection
                represents exceptional craftsmanship. Our team ensures careful
                handling and secure packaging for all orders.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-50 w-full">
      <div
        class="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-7xl mx-auto"
      >
        <div class="col-span-1 md:col-span-1">
          <span
            class="font-manrope font-black text-slate-900 uppercase tracking-tighter text-lg"
            >Architect Merchant</span
          >
          <p class="mt-4 font-inter text-xs text-slate-500 leading-relaxed">
            Curating the world's most precise structural details for the modern
            environment.
          </p>
        </div>
        <div>
          <h4
            class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6"
          >
            Collections
          </h4>
          <ul class="space-y-4">
            <li>
              <RouterLink
                to="/catalog"
                class="font-inter text-xs text-slate-400 hover:text-indigo-500 transition-opacity duration-200"
              >
                Residential
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/catalog"
                class="font-inter text-xs text-slate-400 hover:text-indigo-500 transition-opacity duration-200"
              >
                Commercial
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/catalog"
                class="font-inter text-xs text-slate-400 hover:text-indigo-500 transition-opacity duration-200"
              >
                Hardware
              </RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h4
            class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6"
          >
            Support
          </h4>
          <ul class="space-y-4 font-inter text-xs text-slate-400">
            <li>
              <RouterLink
                to="/"
                class="hover:text-indigo-500 transition-opacity duration-200"
              >
                Shipping
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/"
                class="hover:text-indigo-500 transition-opacity duration-200"
              >
                Contact
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/"
                class="hover:text-indigo-500 transition-opacity duration-200"
              >
                Returns
              </RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h4
            class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6"
          >
            Legal
          </h4>
          <ul class="space-y-4 font-inter text-xs text-slate-400">
            <li>
              <RouterLink
                to="/"
                class="hover:text-indigo-500 transition-opacity duration-200"
              >
                Privacy Policy
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/"
                class="hover:text-indigo-500 transition-opacity duration-200"
              >
                Terms of Service
              </RouterLink>
            </li>
          </ul>
          <div class="mt-8 pt-8 border-t border-slate-200">
            <p class="font-inter text-xs text-slate-500">
              © 2024 Architectural Merchant. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
