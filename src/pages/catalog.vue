<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useCheckout } from '../composables/useCheckout'

const { state } = useCheckout()

const cartItemCount = computed(() => {
  return state.value.cart.reduce((sum, item) => sum + item.quantity, 0)
})

useHead({
  title: 'Product Catalog | Architect Merchant'
})
</script>

<template>
  <div class="min-h-screen bg-surface text-on-surface antialiased">

    <!-- Top Navigation Bar -->
    <nav class="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div class="flex justify-between items-center h-16 px-8 max-w-full mx-auto">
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
              class="font-manrope tracking-tight text-sm font-medium text-indigo-700 border-b-2 border-indigo-700 pb-1 transition-all duration-300"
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
          <RouterLink to="/cart" class="relative">
            <span class="material-symbols-outlined text-indigo-900 active:scale-95 transition-transform">
              shopping_cart
            </span>
            <span
              v-if="cartItemCount > 0"
              class="absolute -top-2 -right-2 bg-primary text-on-primary text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
            >
              {{ cartItemCount }}
            </span>
          </RouterLink>
          <button class="material-symbols-outlined text-indigo-900 active:scale-95 transition-transform">
            account_circle
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="pt-24 pb-24 px-8 max-w-7xl mx-auto">
      <header class="mb-16">
        <h1 class="text-4xl font-extrabold tracking-tight text-indigo-950 mb-2">
          Hardware Collections
        </h1>
        <p class="text-on-surface-variant text-sm">
          Showing 1,240 curated objects for the modern home.
        </p>
      </header>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <!-- Product Card 1 -->
        <div class="group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
          <div class="aspect-4/5 overflow-hidden bg-slate-100">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg"
              alt="Linear Brass Lever"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            >
            <div class="absolute top-4 left-4">
              <span class="bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-primary px-3 py-1 rounded-full shadow-sm">
                New Collection
              </span>
            </div>
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-headline font-bold text-lg text-on-surface group-hover:text-primary transition-colors">
                Linear Brass Lever
              </h3>
              <div class="flex items-center text-tertiary">
                <span
                  class="material-symbols-outlined text-sm"
                  style="font-variation-settings: 'FILL' 1;"
                >star</span>
                <span class="text-xs font-bold ml-1 text-on-surface">4.9</span>
              </div>
            </div>
            <p class="text-on-surface-variant text-sm mb-4 leading-relaxed">
              Solid brass construction with a knurled grip texture for tactile precision.
            </p>
            <div class="flex justify-between items-center pt-4 border-t border-outline-variant/10">
              <span class="text-xl font-headline font-bold text-on-surface">$345.00</span>
              <RouterLink
                to="/product/linear-brass-lever"
                class="bg-primary hover:bg-primary-container text-on-primary p-2 rounded-lg active:scale-95 transition-all"
              >
                <span class="material-symbols-outlined">add_shopping_cart</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- Product Card 2 -->
        <div class="group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
          <div class="aspect-4/5 overflow-hidden bg-slate-100">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAhI6OiWHd1hFRCd4XDemKjlJ5hueQwvkiTa4QEOgMJIZrvCAOw0k7nN5xxkD4mVoO1OkeEjZTKSd3qbUEvAZ2lRzVcBNcN7uXJWv3mQL1G9Jeg29a3C_Gk9Zabchk6nvTV7Q9QtlewkS0eLSK-bkyLHSKDiI683yUJmSt14fmC_MPBsiC2I2Vrf2GnJDd0E5lhgbWv1bxxglWsKiubSFWzhnB6kHHKdQXszG5fz7am4FrdTAHgKluRNi4Em4s8N-Gxxdjcg0MtOc"
              alt="The Helvetia Lounge"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            >
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-headline font-bold text-lg text-on-surface group-hover:text-primary transition-colors">
                The Helvetia Lounge
              </h3>
              <div class="flex items-center text-tertiary">
                <span
                  class="material-symbols-outlined text-sm"
                  style="font-variation-settings: 'FILL' 1;"
                >star</span>
                <span class="text-xs font-bold ml-1 text-on-surface">5.0</span>
              </div>
            </div>
            <p class="text-on-surface-variant text-sm mb-4 leading-relaxed">
              A masterpiece of precision engineering and organic form. Crafted from solid sustainable oak.
            </p>
            <div class="flex justify-between items-center pt-4 border-t border-outline-variant/10">
              <span class="text-xl font-headline font-bold text-on-surface">$1,850.00</span>
              <RouterLink
                to="/product/helvetia-lounge"
                class="bg-primary hover:bg-primary-container text-on-primary p-2 rounded-lg active:scale-95 transition-all"
              >
                <span class="material-symbols-outlined">add_shopping_cart</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- Product Card 3 -->
        <div class="group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
          <div class="aspect-4/5 overflow-hidden bg-slate-100">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmg-B64o1-V2ljjnWobpIUDmLvRpdEQPvDRuT4kphBJyKJyAxDymC1RoEc_4rRyFE3Fai9GyFH5i9aqERbA_G0XLGlJlaUKTOeCMsrEe4B-EwmSrfP6yEaGmQslLalqLjWzgjiZtr0jUzi_VMUMNfwTlMJC2WvsDsGoWYNZ51preAiEXEPfkC5P7Tl9uxA_sdfZiN17TaSNt-Kn6XCT3cNa7lGLJ1TxqVXabACh3XQ3gry3mJo2MgFKAEZXdCMRkZyjCybOcv1D8U"
              alt="Obsidian Halo"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            >
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-headline font-bold text-lg text-on-surface group-hover:text-primary transition-colors">
                Obsidian Halo
              </h3>
              <div class="flex items-center text-tertiary">
                <span
                  class="material-symbols-outlined text-sm"
                  style="font-variation-settings: 'FILL' 1;"
                >star</span>
                <span class="text-xs font-bold ml-1 text-on-surface">4.8</span>
              </div>
            </div>
            <p class="text-on-surface-variant text-sm mb-4 leading-relaxed">
              Architectural lighting featuring integrated dimmable LED with a warm 2700K profile.
            </p>
            <div class="flex justify-between items-center pt-4 border-t border-outline-variant/10">
              <span class="text-xl font-headline font-bold text-on-surface">$1,280.00</span>
              <RouterLink
                to="/product/obsidian-halo"
                class="bg-primary hover:bg-primary-container text-on-primary p-2 rounded-lg active:scale-95 transition-all"
              >
                <span class="material-symbols-outlined">add_shopping_cart</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-50 w-full border-t-0 mt-24">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-7xl mx-auto">
        <div class="col-span-1 md:col-span-1">
          <span class="font-manrope font-black text-slate-900 uppercase tracking-tighter text-lg">Architect Merchant</span>
          <p class="mt-4 font-inter text-xs text-slate-500 leading-relaxed">
            Curating the world's most precise structural details for the modern environment.
          </p>
        </div>
        <div>
          <h4 class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6">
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
          <h4 class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6">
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
          <h4 class="text-indigo-900 font-manrope font-bold text-xs uppercase tracking-widest mb-6">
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