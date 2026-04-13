<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useCheckout } from '../composables/useCheckout'

const { state } = useCheckout()

const cartItemCount = computed(() => {
  return state.value.cart.reduce((sum, item) => sum + item.quantity, 0)
})

useHead({
  title: 'Architect Merchant | Curated Design Objects'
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

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div class="absolute inset-0 bg-linear-to-br from-slate-50 via-slate-100 to-slate-200" />
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div class="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <span class="inline-block text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6">
          Est. 2024
        </span>
        <h1 class="text-5xl md:text-7xl xl:text-8xl font-extrabold tracking-tighter text-indigo-950 mb-8 leading-tight">
          Curating the World's Most <span class="text-primary">Precise</span> Structural Details
        </h1>
        <p class="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed">
          A collection of architectural hardware, furniture, and lighting for the modern environment.
          Each piece selected for its exceptional craftsmanship and timeless design.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink
            to="/catalog"
            class="bg-primary hover:bg-primary-container text-on-primary font-bold py-4 px-8 rounded-xl active:scale-[0.98] transition-all inline-flex items-center justify-center gap-3 text-lg"
          >
            Explore Collections
            <span class="material-symbols-outlined">arrow_forward</span>
          </RouterLink>
          <RouterLink
            to="/catalog"
            class="border-2 border-outline-variant hover:border-primary text-on-surface hover:text-primary font-bold py-4 px-8 rounded-xl active:scale-[0.98] transition-all inline-flex items-center justify-center gap-3 text-lg"
          >
            View Lookbook
          </RouterLink>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <span class="material-symbols-outlined text-on-surface-variant text-2xl">expand_more</span>
      </div>
    </section>

    <!-- Featured Categories -->
    <section class="py-32 px-8 max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 block">
          Categories
        </span>
        <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-950 mb-6">
          Shop by Category
        </h2>
        <p class="text-on-surface-variant max-w-xl mx-auto">
          Discover our carefully curated selection of architectural elements designed to elevate any space.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Category Card 1 -->
        <RouterLink
          to="/catalog"
          class="group relative overflow-hidden rounded-2xl aspect-4/5 bg-surface-container-lowest"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg"
            alt="Hardware"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          >
          <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <h3 class="text-2xl font-bold text-white mb-2">
              Hardware
            </h3>
            <p class="text-white/80 text-sm">
              Door handles, knobs & architectural fittings
            </p>
          </div>
        </RouterLink>

        <!-- Category Card 2 -->
        <RouterLink
          to="/catalog"
          class="group relative overflow-hidden rounded-2xl aspect-4/5 bg-surface-container-lowest"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAhI6OiWHd1hFRCd4XDemKjlJ5hueQwvkiTa4QEOgMJIZrvCAOw0k7nN5xxkD4mVoO1OkeEjZTKSd3qbUEvAZ2lRzVcBNcN7uXJWv3mQL1G9Jeg29a3C_Gk9Zabchk6nvTV7Q9QtlewkS0eLSK-bkyLHSKDiI683yUJmSt14fmC_MPBsiC2I2Vrf2GnJDd0E5lhgbWv1bxxglWsKiubSFWzhnB6kHHKdQXszG5fz7am4FrdTAHgKluRNi4Em4s8N-Gxxdjcg0MtOc"
            alt="Furniture"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          >
          <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <h3 class="text-2xl font-bold text-white mb-2">
              Furniture
            </h3>
            <p class="text-white/80 text-sm">
              Chairs, tables & seating solutions
            </p>
          </div>
        </RouterLink>

        <!-- Category Card 3 -->
        <RouterLink
          to="/catalog"
          class="group relative overflow-hidden rounded-2xl aspect-4/5 bg-surface-container-lowest"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmg-B64o1-V2ljjnWobpIUDmLvRpdEQPvDRuT4kphBJyKJyAxDymC1RoEc_4rRyFE3Fai9GyFH5i9aqERbA_G0XLGlJlaUKTOeCMsrEe4B-EwmSrfP6yEaGmQslLalqLjWzgjiZtr0jUzi_VMUMNfwTlMJC2WvsDsGoWYNZ51preAiEXEPfkC5P7Tl9uxA_sdfZiN17TaSNt-Kn6XCT3cNa7lGLJ1TxqVXabACh3XQ3gry3mJo2MgFKAEZXdCMRkZyjCybOcv1D8U"
            alt="Lighting"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          >
          <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <h3 class="text-2xl font-bold text-white mb-2">
              Lighting
            </h3>
            <p class="text-white/80 text-sm">
              Architectural & ambient illumination
            </p>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Featured Products Preview -->
    <section class="py-32 px-8 bg-slate-50">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 block">
            Featured
          </span>
          <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-950 mb-6">
            New Arrivals
          </h2>
          <p class="text-on-surface-variant max-w-xl mx-auto">
            The latest additions to our collection, featuring exceptional pieces from renowned designers.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Product Card 1 -->
          <div class="group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
            <RouterLink
              to="/product/linear-brass-lever"
              class="block"
            >
              <div class="aspect-4/5 overflow-hidden bg-slate-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg"
                  alt="Linear Brass Lever"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
              </div>
            </RouterLink>
            <div class="p-6">
              <h3 class="font-headline font-bold text-lg text-on-surface mb-2">
                Linear Brass Lever
              </h3>
              <p class="text-on-surface-variant text-sm mb-4">
                Solid brass with knurled grip
              </p>
              <div class="flex justify-between items-center">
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
            <RouterLink
              to="/product/helvetia-lounge"
              class="block"
            >
              <div class="aspect-4/5 overflow-hidden bg-slate-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAhI6OiWHd1hFRCd4XDemKjlJ5hueQwvkiTa4QEOgMJIZrvCAOw0k7nN5xxkD4mVoO1OkeEjZTKSd3qbUEvAZ2lRzVcBNcN7uXJWv3mQL1G9Jeg29a3C_Gk9Zabchk6nvTV7Q9QtlewkS0eLSK-bkyLHSKDiI683yUJmSt14fmC_MPBsiC2I2Vrf2GnJDd0E5lhgbWv1bxxglWsKiubSFWzhnB6kHHKdQXszG5fz7am4FrdTAHgKluRNi4Em4s8N-Gxxdjcg0MtOc"
                  alt="The Helvetia Lounge"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
              </div>
            </RouterLink>
            <div class="p-6">
              <h3 class="font-headline font-bold text-lg text-on-surface mb-2">
                The Helvetia Lounge
              </h3>
              <p class="text-on-surface-variant text-sm mb-4">
                Solid sustainable oak
              </p>
              <div class="flex justify-between items-center">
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
            <RouterLink
              to="/product/obsidian-halo"
              class="block"
            >
              <div class="aspect-4/5 overflow-hidden bg-slate-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmg-B64o1-V2ljjnWobpIUDmLvRpdEQPvDRuT4kphBJyKJyAxDymC1RoEc_4rRyFE3Fai9GyFH5i9aqERbA_G0XLGlJlaUKTOeCMsrEe4B-EwmSrfP6yEaGmQslLalqLjWzgjiZtr0jUzi_VMUMNfwTlMJC2WvsDsGoWYNZ51preAiEXEPfkC5P7Tl9uxA_sdfZiN17TaSNt-Kn6XCT3cNa7lGLJ1TxqVXabACh3XQ3gry3mJo2MgFKAEZXdCMRkZyjCybOcv1D8U"
                  alt="Obsidian Halo"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
              </div>
            </RouterLink>
            <div class="p-6">
              <h3 class="font-headline font-bold text-lg text-on-surface mb-2">
                Obsidian Halo
              </h3>
              <p class="text-on-surface-variant text-sm mb-4">
                Integrated dimmable LED
              </p>
              <div class="flex justify-between items-center">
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

        <div class="text-center mt-12">
          <RouterLink
            to="/catalog"
            class="inline-flex items-center gap-3 text-primary font-bold hover:gap-4 transition-all"
          >
            View All Products
            <span class="material-symbols-outlined">arrow_forward</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Brand Story Section -->
    <section class="py-32 px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 block">
            Our Philosophy
          </span>
          <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-950 mb-8">
            Precision Meets Purpose
          </h2>
          <div class="space-y-6 text-on-surface-variant leading-relaxed">
            <p>
              At Architect Merchant, we believe that the smallest details make the biggest impact.
              Every door handle, every light fixture, every piece of furniture is an opportunity
              to elevate the human experience.
            </p>
            <p>
              We collaborate with master craftsmen and visionary designers to curate a collection
              that transcends trends. Each piece in our catalog has been selected for its
              exceptional quality, timeless design, and commitment to sustainable practices.
            </p>
          </div>
          <div class="mt-10 flex gap-8">
            <div>
              <span class="text-4xl font-bold text-primary">50+</span>
              <p class="text-sm text-on-surface-variant mt-1">
                Designer Partners
              </p>
            </div>
            <div>
              <span class="text-4xl font-bold text-primary">12K</span>
              <p class="text-sm text-on-surface-variant mt-1">
                Projects Completed
              </p>
            </div>
            <div>
              <span class="text-4xl font-bold text-primary">30</span>
              <p class="text-sm text-on-surface-variant mt-1">
                Countries Served
              </p>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="aspect-4/5 rounded-2xl overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg"
              alt="Craftsmanship"
              class="w-full h-full object-cover"
            >
          </div>
          <div class="absolute -bottom-8 -left-8 bg-primary text-on-primary p-8 rounded-2xl shadow-xl">
            <span class="text-5xl font-bold">2024</span>
            <p class="text-sm mt-2 opacity-80">
              Years of Excellence
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="py-32 px-8 bg-slate-900">
      <div class="max-w-3xl mx-auto text-center">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 block">
          Stay Updated
        </span>
        <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
          Join Our Design Community
        </h2>
        <p class="text-slate-400 mb-10 max-w-xl mx-auto">
          Subscribe to receive exclusive access to new collections, design insights,
          and special offers from Architect Merchant.
        </p>
        <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            class="flex-1 bg-slate-800 border border-slate-700 text-white px-6 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
          >
          <button
            type="submit"
            class="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-4 rounded-xl active:scale-[0.98] transition-all whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-50 w-full">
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
