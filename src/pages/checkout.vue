<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useHead } from "@unhead/vue";
import { useCheckout } from "../composables/useCheckout";

const router = useRouter();
const { state, processPayment, clearError } = useCheckout();

useHead({
  title: "Checkout | Architect Merchant",
  meta: [
    {
      name: "description",
      content:
        "Review your selection of architectural artifacts and finalize your acquisition.",
    },
  ],
});

const isProcessing = ref(false);

const handleSubmit = async () => {
  isProcessing.value = true;
  await processPayment();
  isProcessing.value = false;
};

const onCloseSuccess = () => {
  router.push("/");
};
</script>

<template>
  <div class="min-h-screen bg-surface text-on-surface antialiased">
    <!-- TopNavBar -->
    <nav class="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div
        class="flex justify-between items-center h-16 px-8 max-w-full mx-auto"
      >
        <div class="flex items-center gap-8">
          <RouterLink
            to="/"
            class="text-xl font-bold tracking-tighter text-indigo-950 brand-font"
          >
            Architect Merchant
          </RouterLink>
          <div class="hidden md:flex items-center gap-6">
            <RouterLink
              to="/catalog"
              class="font-manrope tracking-tight text-sm font-medium text-slate-600 hover:text-indigo-600 transition-all duration-300"
            >
              Collections
            </RouterLink>
            <RouterLink
              to="/catalog"
              class="font-manrope tracking-tight text-sm font-medium text-slate-600 hover:text-indigo-600 transition-all duration-300"
            >
              New Arrivals
            </RouterLink>
            <RouterLink
              to="/catalog"
              class="font-manrope tracking-tight text-sm font-medium text-slate-600 hover:text-indigo-600 transition-all duration-300"
            >
              Archive
            </RouterLink>
            <RouterLink
              to="/catalog"
              class="font-manrope tracking-tight text-sm font-medium text-slate-600 hover:text-indigo-600 transition-all duration-300"
            >
              Sale
            </RouterLink>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <button
            class="material-symbols-outlined text-indigo-900 active:scale-95 transition-transform"
          >
            shopping_cart
          </button>
          <button
            class="material-symbols-outlined text-indigo-900 active:scale-95 transition-transform"
          >
            account_circle
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      <header class="mb-16">
        <h1 class="text-4xl font-extrabold tracking-tight text-indigo-950 mb-2">
          Checkout
        </h1>
        <p class="text-on-surface-variant font-body">
          Review your selection of architectural artifacts and finalize your
          acquisition.
        </p>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <!-- Left Column: Forms -->
        <section class="lg:col-span-7 space-y-12">
          <!-- Error Message -->
          <div
            v-if="state.error"
            class="bg-error-container text-error p-4 rounded-xl flex items-center gap-3"
          >
            <span class="material-symbols-outlined">error</span>
            <span>{{ state.error }}</span>
            <button
              class="ml-auto"
              @click="clearError"
            >
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <!-- Shipping Details -->
          <CheckoutShippingForm />

          <!-- Shipping Method -->
          <CheckoutShippingMethod />

          <!-- Payment Information -->
          <CheckoutPaymentForm />
        </section>

        <!-- Right Column: Order Summary -->
        <aside class="lg:col-span-5">
          <CheckoutOrderSummary />

          <!-- Complete Order Button -->
          <div class="mt-8">
            <button
              :disabled="isProcessing"
              class="w-full primary-gradient text-on-primary font-bold py-5 rounded-lg shadow-xl hover:opacity-90 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              @click="handleSubmit"
            >
              <span
                v-if="isProcessing"
                class="material-symbols-outlined animate-spin"
              >progress_activity</span>
              <span v-else>Complete Order</span>
              <span
                v-if="!isProcessing"
                class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform"
              >arrow_forward</span>
            </button>
            <div
              class="mt-6 flex items-center justify-center gap-2 text-xs text-on-surface-variant"
            >
              <span class="material-symbols-outlined text-sm">lock</span>
              Secure encrypted checkout
            </div>
          </div>
        </aside>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-50 w-full border-t-0 mt-24">
      <div
        class="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-7xl mx-auto"
      >
        <div class="col-span-1 md:col-span-1">
          <span
            class="font-manrope font-black text-slate-900 uppercase tracking-tighter text-lg"
          >Architect Merchant</span>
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

    <!-- Success Modal -->
    <CheckoutSuccessModal
      v-if="state.isSuccess"
      @close="onCloseSuccess"
    />
  </div>
</template>
