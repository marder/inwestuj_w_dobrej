<script setup>
import { onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

// Import images
import imgHero from "@/assets/img/Slajd_13__1.jpeg";

import { updateMetaTags } from "@/utils/seo";

onMounted(() => {
  AOS.init({ duration: 1000, once: true });
  updateMetaTags(
    "Inwestuj w Dobrej - Oficjalny Portal Inwestycyjny Gminy Dobra",
    "Zapraszamy do inwestowania w Gminie Dobra. Atrakcyjne tereny, wsparcie dla biznesu i doskonała lokalizacja w sercu Wielkopolski."
  );
});

const stats = [
  { label: "Liczba ludności", value: "6013" },
  { label: "Stopa bezrobocia", value: "3,1%" },
  { label: "Dystans do Poznania", value: "100 km" },
  { label: "Dystans do Łodzi", value: "50 km" },
];

const reasons = [
  { title: "Dobra lokalizacja", desc: "Niedaleko ważnych ośrodków miejskich: Poznań i Łódź." },
  { title: "Orientacja na biznes", desc: "Profesjonalna i kompleksowa obsługa inwestorów." },
  { title: "Zasoby ludzkie", desc: "59,6% mieszkańców w wieku produkcyjnym." },
  { title: "Infrastruktura", desc: "Droga krajowa 83 oraz bliskość autostrad." },
];
</script>

<template>
  <div class="overflow-hidden bg-white">
    <!-- Hero Section -->
    <section class="relative h-[85vh] flex items-center justify-center text-white">
      <div class="absolute inset-0 z-0">
        <img :src="imgHero" alt="Gmina Dobra" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gray-900/40"></div>
      </div>
      
      <div class="container mx-auto px-6 relative z-10 text-center" data-aos="fade-up">
        <p class="text-navyBlue font-black tracking-[0.4em] uppercase mb-6 text-sm bg-white/90 inline-block px-4 py-1 rounded shadow-lg">Gmina Dobra</p>
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-black mb-8 font-Montserrat uppercase tracking-tight leading-tight">
          Inwestuj w <span class="text-white bg-navyBlue px-4 py-1 inline-block">Dobrej</span>
        </h1>
        <p class="text-xl md:text-2xl font-medium max-w-2xl mx-auto text-gray-100 mb-12 drop-shadow-md">
          Profesjonalne wsparcie i atrakcyjne tereny pod rozwój Twojego biznesu.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-6">
          <RouterLink to="/oferta-inwestycyjna" class="bg-navyBlue text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-1">
            Oferta Inwestycyjna
          </RouterLink>
          <RouterLink to="/o-gminie" class="bg-white text-gray-800 px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1">
            O Gminie
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Stats Bar (Clean White/Gray) -->
    <section class="py-12 md:py-16 bg-white border-b border-gray-100 relative z-20 shadow-2xl mx-4 md:mx-10 -mt-10 rounded-2xl">
      <div class="container mx-auto px-4 md:px-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div v-for="(stat, index) in stats" :key="stat.label" :class="{ 'pt-8 md:pt-0': index > 0 }">
            <p class="text-navyBlue text-4xl lg:text-5xl font-black mb-2">{{ stat.value }}</p>
            <p class="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black px-2">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Invest (High Contrast) -->
    <section class="py-32 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-8" data-aos="fade-up">
          <div class="max-w-2xl">
            <h2 class="text-4xl md:text-5xl font-black text-gray-900 font-Montserrat mb-6 tracking-tighter">
              Dlaczego warto <span class="text-navyBlue">zainwestować</span> właśnie tutaj?
            </h2>
            <div class="w-20 h-2 bg-navyBlue rounded-full"></div>
          </div>
          <p class="text-gray-500 max-w-sm font-medium">
            Gmina Dobra to nie tylko lokalizacja, to przede wszystkim klimat sprzyjający nowoczesnemu biznesowi.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div v-for="(reason, index) in reasons" :key="reason.title" 
               class="p-8 bg-white group transition-all duration-300 hover:bg-navyBlue shadow-sm border border-gray-100 flex flex-col h-full"
               data-aos="fade-up" :data-aos-delay="index * 100">
            <div class="w-10 h-1 bg-navyBlue group-hover:bg-white mb-6 transition-colors"></div>
            <h3 class="text-sm md:text-base font-bold text-gray-900 mb-4 group-hover:text-white transition-colors uppercase tracking-tighter">{{ reason.title }}</h3>
            <p class="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed text-xs md:text-sm">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section (Red Accent) -->
    <section class="py-24 bg-navyBlue text-white relative overflow-hidden">
      <div class="container mx-auto px-6 text-center relative z-10">
        <h2 class="text-3xl md:text-5xl font-black font-Montserrat mb-8 tracking-tighter uppercase">Potrzebujesz więcej informacji?</h2>
        <p class="text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-light">
          Nasi specjaliści pomogą Ci przejść przez każdy etap Twojej inwestycji.
        </p>
        <RouterLink to="/kontakt" class="inline-block bg-white text-navyBlue px-12 py-5 rounded-lg font-black uppercase tracking-[0.2em] hover:bg-gray-100 transition-all shadow-2xl hover:scale-105">
          Skontaktuj się z nami
        </RouterLink>
      </div>
    </section>
  </div>
</template>
