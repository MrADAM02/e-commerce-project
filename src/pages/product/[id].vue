<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCheckout } from '../../composables/useCheckout'
import type { CartItem } from '../../composables/useCheckout'

const route = useRoute()
const router = useRouter()
const productId = computed(() => route.params.id as string)
const { addItem } = useCheckout()

useHead({
  title: 'Product Detail | Architect Merchant'
})

// Product data - in real app would be fetched from API
const products = [
  {
    id: 'linear-brass-lever',
    name: 'Linear Brass Lever',
    price: 345.00,
    rating: 4.9,
    description: 'Solid brass construction with a knurled grip texture for tactile precision.',
    longDescription: 'The Linear Brass Lever represents the pinnacle of architectural hardware design. Each piece is meticulously crafted from solid brass, featuring a distinctive knurled grip texture that provides both visual interest and functional precision. The warm golden tones of the brass develop a natural patina over time, making each lever uniquely yours.',
    features: ['Solid brass construction', 'Knurled grip texture', 'Standard US3 backset', 'Lifetime warranty'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg'
    ]
  },
  {
    id: 'helvetia-lounge',
    name: 'The Helvetia Lounge',
    price: 1850.00,
    rating: 5.0,
    description: 'A masterpiece of precision engineering and organic form. Crafted from solid sustainable oak.',
    longDescription: 'The Helvetia Lounge chair embodies Swiss precision and organic modernism. Hand-carved from sustainably sourced oak, each curve is calculated for ergonomic perfection while maintaining a sculptural presence. The low-slung profile and generous proportions create an inviting sanctuary for contemplation.',
    features: ['Solid sustainable oak', 'Hand-finished oil coating', 'Ergonomic design', 'Made in Switzerland'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAhI6OiWHd1hFRCd4XDemKjlJ5hueQwvkiTa4QEOgMJIZrvCAOw0k7nN5xxkD4mVoO1OkeEjZTKSd3qbUEvAZ2lRzVcBNcN7uXJWv3mQL1G9Jeg29a3C_Gk9Zabchk6nvTV7Q9QtlewkS0eLSK-bkyLHSKDiI683yUJmSt14fmC_MPBsiC2I2Vrf2GnJDd0E5lhgbWv1bxxglWsKiubSFWzhnB6kHHKdQXszG5fz7am4FrdTAHgKluRNi4Em4s8N-Gxxdjcg0MtOc'
    ]
  },
  {
    id: 'obsidian-halo',
    name: 'Obsidian Halo',
    price: 1280.00,
    rating: 4.8,
    description: 'Architectural lighting featuring integrated dimmable LED with a warm 2700K profile.',
    longDescription: 'The Obsidian Halo is a study in minimalist illumination. Its matte black aluminum body houses a precision-engineered LED array that produces a warm, even glow. The integrated dimming system allows for seamless adjustment from ambient to task lighting, while the magnetic mounting system ensures effortless installation.',
    features: ['Integrated dimmable LED', '2700K warm light profile', 'Magnetic mounting system', '50,000 hour lifespan'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAmg-B64o1-V2ljjnWobpIUDmLvRpdEQPvDRuT4kphBJyKJyAxDymC1RoEc_4rRyFE3Fai9GyFH5i9aqERbA_G0XLGlJlaUKTOeCMsrEe4B-EwmSrfP6yEaGmQslLalqLjWzgjiZtr0jUzi_VMUMNfwTlMJC2WvsDsGoWYNZ51preAiEXEPfkC5P7Tl9uxA_sdfZiN17TaSNt-Kn6XCT3cNa7lGLJ1TxqVXabACh3XQ3gry3mJo2MgFKAEZXdCMRkZyjCybOcv1D8U'
    ]
  }
]

const product = computed(() => {
  const found = products.find(p => p.id === productId.value)
  return found!
})
const quantity = ref(1)

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}

const addToCart = () => {
  const newItem: CartItem = {
    id: product.value.id,
    name: product.value.name,
    price: product.value.price,
    quantity: quantity.value,
    image: product.value.images[0],
    variant: product.value.features[0]
  }
  addItem(newItem)
  router.push('/cart')
}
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
          <RouterLink to="/cart" class="relative">
            <span class="material-symbols-outlined text-indigo-900 active:scale-95 transition-transform">
              shopping_cart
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
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
        <RouterLink
          to="/"
          class="hover:text-primary transition-colors"
        >
          Home
        </RouterLink>
        <span class="text-outline-variant">/</span>
        <RouterLink
          to="/catalog"
          class="hover:text-primary transition-colors"
        >
          Catalog
        </RouterLink>
        <span class="text-outline-variant">/</span>
        <span class="text-on-surface font-medium">{{ product.name }}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
        <!-- Product Image Gallery -->
        <div class="space-y-4">
          <div class="aspect-4/5 overflow-hidden bg-slate-100 rounded-xl">
            <img
              :src="product.images[0]"
              :alt="product.name"
              class="w-full h-full object-cover"
            >
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div
              v-for="i in 4"
              :key="i"
              class="aspect-square overflow-hidden bg-slate-100 rounded-lg cursor-pointer border-2 border-transparent hover:border-primary transition-all"
            >
              <img
                :src="product.images[0]"
                :alt="`${product.name} view ${i}`"
                class="w-full h-full object-cover"
              >
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="flex flex-col">
          <div class="mb-2 flex items-center gap-2">
            <span class="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              In Stock
            </span>
          </div>

          <h1 class="text-3xl xl:text-4xl font-extrabold tracking-tight text-on-surface mb-4">
            {{ product.name }}
          </h1>

          <div class="flex items-center gap-4 mb-6">
            <div class="flex items-center text-tertiary">
              <span
                v-for="i in 5"
                :key="i"
                class="material-symbols-outlined text-sm"
                :style="i <= Math.floor(product.rating) ? 'font-variation-settings: FILL 1;' : ''"
              >star</span>
            </div>
            <span class="text-sm text-on-surface-variant">{{ product.rating }} (128 reviews)</span>
          </div>

          <p class="text-3xl font-headline font-bold text-on-surface mb-6">
            {{ formatPrice(product.price) }}
          </p>

          <p class="text-on-surface-variant leading-relaxed mb-8">
            {{ product.longDescription }}
          </p>

          <!-- Features -->
          <div class="mb-8">
            <h3 class="text-sm font-bold text-on-surface uppercase tracking-widest mb-4">
              Specifications
            </h3>
            <ul class="space-y-2">
              <li
                v-for="feature in product.features"
                :key="feature"
                class="flex items-center gap-3 text-sm text-on-surface-variant"
              >
                <span
                  class="material-symbols-outlined text-primary text-sm"
                  style="font-variation-settings: 'FILL' 1;"
                >check_circle</span>
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- Quantity Selector -->
          <div class="mb-8">
            <h3 class="text-sm font-bold text-on-surface uppercase tracking-widest mb-4">
              Quantity
            </h3>
            <div class="flex items-center gap-4">
              <div class="flex items-center border border-outline-variant rounded-lg">
                <button
                  class="px-4 py-3 text-on-surface hover:bg-surface-container transition-colors active:scale-95"
                  @click="quantity = Math.max(1, quantity - 1)"
                >
                  <span class="material-symbols-outlined text-sm">remove</span>
                </button>
                <span class="px-6 py-3 font-medium text-on-surface border-x border-outline-variant min-w-15 text-center">
                  {{ quantity }}
                </span>
                <button
                  class="px-4 py-3 text-on-surface hover:bg-surface-container transition-colors active:scale-95"
                  @click="quantity = quantity + 1"
                >
                  <span class="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Add to Cart -->
          <div class="flex gap-4 mt-auto">
            <button
              class="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-4 px-6 rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              @click="addToCart"
            >
              <span class="material-symbols-outlined">shopping_cart</span>
              Add to Cart — {{ formatPrice(product.price * quantity) }}
            </button>
            <button
              class="p-4 border border-outline-variant rounded-xl hover:bg-surface-container transition-colors active:scale-95"
            >
              <span class="material-symbols-outlined text-on-surface">favorite_border</span>
            </button>
          </div>

          <!-- Trust Badges -->
          <div class="mt-8 pt-8 border-t border-outline-variant/10">
            <div class="grid grid-cols-3 gap-4">
              <div class="text-center">
                <span class="material-symbols-outlined text-primary text-2xl mb-2">local_shipping</span>
                <p class="text-xs text-on-surface-variant">
                  Free Shipping
                </p>
              </div>
              <div class="text-center">
                <span class="material-symbols-outlined text-primary text-2xl mb-2">verified</span>
                <p class="text-xs text-on-surface-variant">
                  Lifetime Warranty
                </p>
              </div>
              <div class="text-center">
                <span class="material-symbols-outlined text-primary text-2xl mb-2">swap_horiz</span>
                <p class="text-xs text-on-surface-variant">
                  30-Day Returns
                </p>
              </div>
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