<script setup>
import herb from "@/assets/img/image4.png";
import { RouterLink } from "vue-router";

const address = "Plac Wojska Polskiego 10, 62-730 Dobra";
const phone = "+48 63 279 90 23";
const email = "sekretariat@dobra24.pl";
</script>

<template>
  <footer class="bg-gray-50 border-t border-gray-200 pt-20 pb-10 overflow-hidden relative">
    <div class="container mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
        
        <!-- Brand Section -->
        <div class="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
          <img :src="herb" alt="Herb Gminy Dobra" class="h-28 mb-8 grayscale hover:grayscale-0 transition-all duration-500" />
          <h2 class="text-2xl font-black font-Montserrat tracking-tighter text-gray-800 mb-2">
            Gmina <span class="text-navyBlue">Dobra</span>
          </h2>
          <p class="text-[10px] uppercase tracking-[0.4em] font-black text-gray-400 mb-8">
            Portal Inwestycyjny
          </p>
        </div>

        <!-- Links Grid -->
        <div class="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
          <!-- Navigation -->
          <div>
            <h3 class="text-[11px] font-black uppercase tracking-widest text-gray-800 mb-8 pb-2 border-b-2 border-navyBlue inline-block">Nawigacja</h3>
            <ul class="space-y-4">
              <li><RouterLink to="/" class="text-gray-500 hover:text-navyBlue transition-colors font-medium text-sm">Strona Główna</RouterLink></li>
              <li><RouterLink to="/o-gminie" class="text-gray-500 hover:text-navyBlue transition-colors font-medium text-sm">O Gminie</RouterLink></li>
              <li><RouterLink to="/oferta-inwestycyjna" class="text-gray-500 hover:text-navyBlue transition-colors font-medium text-sm">Oferta Inwestycyjna</RouterLink></li>
              <li><RouterLink to="/kontakt" class="text-gray-500 hover:text-navyBlue transition-colors font-medium text-sm">Kontakt</RouterLink></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="sm:col-span-2">
            <h3 class="text-[11px] font-black uppercase tracking-widest text-gray-800 mb-8 pb-2 border-b-2 border-navyBlue inline-block">Kontakt</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div class="space-y-6">
                 <div class="flex items-start gap-4">
                   <i class="pi pi-map-marker text-navyBlue text-lg"></i>
                   <p class="text-gray-500 text-sm leading-relaxed">{{ address }}</p>
                 </div>
                 <div class="flex items-center gap-4">
                   <i class="pi pi-phone text-navyBlue text-lg"></i>
                   <a :href="'tel:' + phone" class="text-gray-500 hover:text-navyBlue transition-colors font-bold text-sm">{{ phone }}</a>
                 </div>
               </div>
               <div class="space-y-6">
                 <div class="flex items-center gap-4">
                   <i class="pi pi-envelope text-navyBlue text-lg"></i>
                   <a :href="'mailto:' + email" class="text-gray-500 hover:text-navyBlue transition-colors text-sm break-all font-medium">{{ email }}</a>
                 </div>
                 <div class="flex items-center gap-4">
                   <i class="pi pi-clock text-navyBlue text-lg"></i>
                   <p class="text-gray-500 text-sm">Pn-Pt: 7:30 - 15:30</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="mt-20 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p class="text-[10px] uppercase tracking-widest text-gray-400 font-bold">&copy; {{ new Date().getFullYear() }} Urząd Miejski w Dobrej.</p>
        <div class="flex gap-8 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
          <a href="#" class="hover:text-navyBlue transition-colors">Polityka prywatności</a>
          <a href="#" class="hover:text-navyBlue transition-colors">Deklaracja dostępności</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
</style>
