<script setup>
import { ref, onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

// Import images
import imgSupport from "@/assets/img/Slajd_10_Wsparcie_dla_inwestoraGmina_Dobra_1.png";
import imgArea1 from "@/assets/img/Slajd_13__1.jpeg";
import imgArea2 from "@/assets/img/Slajd_13__2.jpeg";
import imgArea3 from "@/assets/img/Slajd_14__1.jpeg";
import imgArea4 from "@/assets/img/Slajd_14__2.jpeg";

import { updateMetaTags } from "@/utils/seo";

onMounted(() => {
  AOS.init({ duration: 800, once: true });
  updateMetaTags(
    "Oferta Inwestycyjna - Gmina Dobra",
    "Szczegółowa oferta inwestycyjna Gminy Dobra. Sprawdź dostępne ulgi podatkowe, wsparcie dla inwestorów i bazę terenów pod rozwój Twojej firmy."
  );
});

const partners = [
  { name: "Łódzka Specjalna Strefa Ekonomiczna", desc: "Zwolnienia z podatku dochodowego (CIT) w ramach Polskiej Strefy Inwestycji." },
  { name: "Turkowska Unia Rozwoju (LGD)", desc: "Organizowanie naborów na projekty wspierające lokalną przedsiębiorczość.", link: "https://www.lgd-tur.org.pl/" }
];

const gallery = [
  { src: imgArea1, title: "Teren Inwestycyjny A", desc: "Doskonałe skomunikowanie z drogą krajową 83." },
  { src: imgArea2, title: "Teren Inwestycyjny B", desc: "Płaski obszar z dostępem do mediów." },
  { src: imgArea3, title: "Infrastruktura Techniczna", desc: "Gotowość do przyłączenia nowych obiektów." },
  { src: imgArea4, title: "Teren Inwestycyjny C", desc: "Bliskość węzłów logistycznych." }
];

// Lightbox logic
const selectedImage = ref(null);
const isLightboxOpen = ref(false);

const openLightbox = (image) => {
  selectedImage.value = image;
  isLightboxOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  isLightboxOpen.value = false;
  selectedImage.value = null;
  document.body.style.overflow = '';
};
</script>

<template>
  <div class="bg-white">
    <!-- Header with Background -->
    <section class="relative py-32 overflow-hidden bg-gray-900 border-b border-white/5">
      <div class="absolute inset-0 z-0">
        <img :src="imgArea1" alt="Investment Area" class="w-full h-full object-cover opacity-50" />
      </div>
      <div class="container mx-auto px-6 text-center relative z-10" data-aos="fade-down">
        <h1 class="text-5xl md:text-6xl font-black font-Montserrat uppercase tracking-tighter text-white mb-6">Oferta Inwestycyjna</h1>
        <div class="w-24 h-2 bg-navyBlue mx-auto rounded-full mb-6"></div>
        <p class="text-gray-300 max-w-2xl mx-auto font-medium italic">Profesjonalne warunki dla nowoczesnego biznesu.</p>
      </div>
    </section>

    <!-- Financial Incentives Section -->
    <section class="py-24 bg-white border-b border-gray-50">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right">
            <h2 class="text-4xl font-black text-gray-900 font-Montserrat uppercase tracking-tight mb-8 italic">Ulgi i <span class="text-navyBlue">Preferencje</span></h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-10">
              Gmina Dobra oferuje konkurencyjne warunki podatkowe dla inwestorów, w tym wysokie progi zwolnień oraz długoterminowe wsparcie.
            </p>
            <div class="space-y-6">
              <div class="bg-gray-50 p-8 rounded-2xl border-l-8 border-navyBlue shadow-sm">
                <p class="text-4xl font-black text-navyBlue mb-2 tracking-tighter">16 000 000 zł</p>
                <p class="text-xs font-black uppercase text-gray-400 tracking-widest">Minimalny próg nakładów dla średnich firm</p>
                <p class="mt-4 text-sm text-gray-500 leading-relaxed font-medium italic">Próg uprawniający do uzyskania zwolnienia z podatku dochodowego CIT.</p>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6" data-aos="fade-left">
            <div class="bg-navyBlue text-white p-8 md:p-10 rounded-3xl shadow-xl flex flex-col justify-between min-h-[220px]">
               <span class="text-xl md:text-2xl font-bold text-white/20 mb-4 tracking-[0.3em] uppercase">CIT</span>
               <div>
                 <h4 class="text-xl font-bold mb-1">10-15 Lat</h4>
                 <p class="text-xs text-gray-300">Okres zwolnienia z podatku.</p>
               </div>
            </div>
            <div class="bg-white border-4 border-navyBlue p-8 md:p-10 rounded-3xl shadow-xl flex flex-col justify-between min-h-[220px]">
               <span class="text-xl md:text-2xl font-bold text-navyBlue/10 mb-4 tracking-[0.3em] uppercase">Pomoc</span>
               <div>
                 <h4 class="text-xl font-black text-navyBlue mb-1 italic">do 35%</h4>
                 <p class="text-xs text-gray-500 font-medium">Intensywność pomocy publicznej.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Support Section -->
    <section class="py-24 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row items-center gap-20">
          <div class="lg:w-1/2" data-aos="fade-right">
            <img :src="imgSupport" alt="Wsparcie" class="rounded-3xl shadow-2xl border-8 border-white" />
          </div>
          <div class="lg:w-1/2 space-y-10" data-aos="fade-left">
            <h2 class="text-4xl font-black text-gray-900 font-Montserrat uppercase tracking-tight italic">Partnerzy <span class="text-navyBlue">Rozwoju</span></h2>
            <div class="space-y-8">
               <div v-for="partner in partners" :key="partner.name" class="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                  <h4 class="text-xl font-black text-gray-900 mb-3">{{ partner.name }}</h4>
                  <p class="text-gray-500 text-sm leading-relaxed mb-4">{{ partner.desc }}</p>
                  <a v-if="partner.link" :href="partner.link" target="_blank" class="text-navyBlue font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-2">
                    Strona internetowa <i class="pi pi-external-link"></i>
                  </a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="py-24 bg-white overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-black text-gray-900 font-Montserrat uppercase tracking-tighter">Potencjał <span class="text-navyBlue">Terenowy</span></h2>
          <div class="w-20 h-1 bg-navyBlue mx-auto mt-4"></div>
          <p class="text-gray-400 mt-4 text-sm italic">Kliknij zdjęcie, aby je powiększyć</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div v-for="(item, index) in gallery" :key="index" 
                class="group relative h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-50 cursor-pointer"
                data-aos="fade-up" :data-aos-delay="index * 100"
                @click="openLightbox(item)">
             <img :src="item.src" :alt="item.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div class="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <h4 class="text-white text-2xl font-black mb-2 uppercase tracking-tight">{{ item.title }}</h4>
               <p class="text-gray-300 text-sm font-medium">{{ item.desc }}</p>
               <div class="mt-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                 <i class="pi pi-search-plus"></i>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-32 bg-gray-50 border-t border-gray-200">
      <div class="container mx-auto px-6 text-center" data-aos="zoom-in">
        <h2 class="text-4xl font-black font-Montserrat mb-10 text-gray-900 uppercase tracking-tight">Gotowy na <span class="text-navyBlue">Inwestycję?</span></h2>
        <p class="text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-medium">
          Skontaktuj się z naszym biurem, aby otrzymać szczegółową dokumentację techniczną wybranych terenów.
        </p>
        <RouterLink to="/kontakt" class="bg-navyBlue text-white px-12 py-5 rounded-lg font-black uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-xl">
          Skontaktuj się z nami
        </RouterLink>
      </div>
    </section>

    <!-- Simple Lightbox Modal -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isLightboxOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-gray-900/95 backdrop-blur-md" @click="closeLightbox">
        <button class="absolute top-6 right-6 text-white text-4xl hover:scale-110 transition-transform z-[210]">
          <i class="pi pi-times"></i>
        </button>
        
        <div class="relative max-w-5xl w-full max-h-full flex flex-col items-center" @click.stop>
          <img :src="selectedImage?.src" :alt="selectedImage?.title" class="rounded-2xl shadow-2xl max-w-full max-h-[80vh] object-contain border-4 border-white/10" />
          <div class="mt-6 text-center">
            <h3 class="text-white text-2xl font-black font-Montserrat uppercase tracking-tighter">{{ selectedImage?.title }}</h3>
            <p class="text-gray-400 mt-2">{{ selectedImage?.desc }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
