<script setup>
import { onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

// Import images
import imgLoc from "@/assets/img/Slajd_3_Gmina_DobraLokalizacjaGmina_Dobra_1.png";
import imgDemo1 from "@/assets/img/Slajd_4_Demografia_i_rynek_pracy_w_gminieLiczba_1.png";
import imgTransport from "@/assets/img/Slajd_6_krajowa_83_przechodząca_przez_teren_gmin_1.png";
import imgEdu1 from "@/assets/img/Slajd_5_Szkolnictwo_zawodowe_i_wyższeStruktura_s_1.png";

import { updateMetaTags } from "@/utils/seo";

onMounted(() => {
  AOS.init({ duration: 800, once: true });
  updateMetaTags(
    "O Gminie - Inwestuj w Dobrej",
    "Poznaj Gminę Dobra – jej lokalizację, demografię oraz potencjał gospodarczy. Dowiedz się, dlaczego warto tutaj ulokować swój biznes."
  );
});
</script>

<template>
  <div class="bg-white">
    <!-- Header with Background -->
    <section class="relative py-32 overflow-hidden bg-gray-900">
      <div class="absolute inset-0 z-0">
        <img src="@/assets/img/dobra.jpg" alt="Panorama" class="w-full h-full object-cover opacity-40" />
      </div>
      <div class="container mx-auto px-6 text-center relative z-10" data-aos="fade-down">
        <h1 class="text-5xl md:text-6xl font-black font-Montserrat uppercase tracking-tighter text-white mb-6">O Gminie</h1>
        <div class="w-24 h-2 bg-navyBlue mx-auto rounded-full mb-6"></div>
        <p class="text-gray-300 max-w-2xl mx-auto font-medium">Poznaj potencjał i możliwości, jakie oferuje Gmina Dobra.</p>
      </div>
    </section>

    <!-- Location -->
    <section class="py-24 container mx-auto px-6">
      <div class="flex flex-col lg:flex-row items-center gap-20">
        <div class="lg:w-1/2" data-aos="fade-right">
          <h2 class="text-3xl font-black text-gray-900 mb-8 font-Montserrat uppercase tracking-tight italic">Lokalizacja</h2>
          <p class="text-gray-500 leading-relaxed mb-10 text-lg">
            Gmina Dobra położona jest w sercu Polski, zapewniając doskonały dostęp do kluczowych ośrodków gospodarczych.
          </p>
          <div class="grid grid-cols-1 gap-6">
            <div class="flex items-center gap-6 p-6 bg-gray-50 rounded-xl border-l-8 border-navyBlue">
              <i class="pi pi-map-marker text-3xl text-navyBlue"></i>
              <div>
                <p class="text-2xl font-black text-gray-800 tracking-tight">Poznań: 100 km</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">Stolica Wielkopolski</p>
              </div>
            </div>
            <div class="flex items-center gap-6 p-6 bg-gray-50 rounded-xl border-l-8 border-navyBlue">
              <i class="pi pi-map-marker text-3xl text-navyBlue"></i>
              <div>
                <p class="text-2xl font-black text-gray-800 tracking-tight">Łódź: 50 km</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">Węzeł logistyczny</p>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2" data-aos="fade-left">
          <img :src="imgLoc" alt="Mapa Lokalizacji" class="rounded-3xl shadow-2xl border-8 border-gray-50" />
        </div>
      </div>
    </section>

    <!-- Demographics -->
    <section class="py-24 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-20" data-aos="fade-up">
          <h2 class="text-4xl font-black text-gray-900 font-Montserrat uppercase tracking-tighter">Demografia i Rynek Pracy</h2>
          <div class="w-20 h-1 bg-navyBlue mx-auto mt-4"></div>
        </div>
        <div class="flex flex-col lg:flex-row-reverse items-center gap-20">
          <div class="lg:w-1/2 space-y-8" data-aos="fade-left">
            <p class="text-gray-500 leading-relaxed text-lg font-medium">
              Gmina Dobra charakteryzuje się młodym społeczeństwem i wysokim udziałem osób w wieku produkcyjnym.
            </p>
            <div class="grid grid-cols-2 gap-8">
              <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <span class="block text-4xl font-black text-navyBlue tracking-tighter mb-2">6 013</span>
                <span class="text-[10px] font-black uppercase tracking-widest text-gray-400">Mieszkańców</span>
              </div>
              <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <span class="block text-4xl font-black text-navyBlue tracking-tighter mb-2">59,6%</span>
                <span class="text-[10px] font-black uppercase tracking-widest text-gray-400">Wiek produkcyjny</span>
              </div>
            </div>
          </div>
          <div class="lg:w-1/2" data-aos="zoom-in">
            <img :src="imgDemo1" alt="Demografia" class="rounded-3xl shadow-2xl" />
          </div>
        </div>
      </div>
    </section>

    <!-- Education & Infrastructure Summary -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6 text-center max-w-4xl" data-aos="fade-up">
         <h2 class="text-3xl font-black text-gray-900 font-Montserrat mb-12 tracking-tight uppercase">Infrastruktura i Edukacja</h2>
         <div class="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div class="p-10 bg-gray-50 rounded-3xl">
              <h4 class="text-xl font-black text-navyBlue mb-4">Kadry dla biznesu</h4>
              <p class="text-sm text-gray-500 leading-relaxed font-medium">Dostęp do wykwalifikowanej kadry zapewniają liczne szkoły zawodowe (11 w powiecie) oraz bliskość uczelni wyższych.</p>
            </div>
            <div class="p-10 bg-gray-50 rounded-3xl">
              <h4 class="text-xl font-black text-navyBlue mb-4">Węzeł drogowy</h4>
              <p class="text-sm text-gray-500 leading-relaxed font-medium">Droga Krajowa nr 83 zapewnia szybki dojazd do kluczowych autostrad A2 i dróg ekspresowych.</p>
            </div>
         </div>
      </div>
    </section>
  </div>
</template>
