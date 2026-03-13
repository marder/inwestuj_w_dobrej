<script setup>
import { onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

// Import images
import imgHero from "@/assets/img/Slajd_13__1.jpeg";
import imgLoc from "@/assets/img/Slajd_3_Gmina_DobraLokalizacjaGmina_Dobra_1.png";
import imgDemo1 from "@/assets/img/Slajd_4_Demografia_i_rynek_pracy_w_gminieLiczba_1.png";
import imgTransport from "@/assets/img/Slajd_6_krajowa_83_przechodząca_przez_teren_gmin_1.png";
import imgSupport from "@/assets/img/Slajd_10_Wsparcie_dla_inwestoraGmina_Dobra_1.png";

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
});

const stats = [
  { label: "Liczba ludności", value: "6013" },
  { label: "Stopa bezrobocia", value: "3,1%" },
  { label: "Średnia płaca (woj.)", value: "5930,40 zł" },
  { label: "Dystans do Poznania", value: "100 km" },
  { label: "Dystans do Łodzi", value: "50 km" },
];

const reasons = [
  { title: "Dobra lokalizacja", desc: "Niedaleko ważnych ośrodków miejskich: Poznań (100 km), Łódź (50 km)." },
  { title: "Orientacja na biznes", desc: "Profesjonalna i kompleksowa obsługa inwestorów oraz dane planistyczne." },
  { title: "Zasoby ludzkie", desc: "59,6% mieszkańców w wieku produkcyjnym. Atrakcyjne koszty pracy." },
  { title: "Infrastruktura", desc: "Droga krajowa 83 oraz bliskość autostrad." },
];
</script>

<template>
  <div class="overflow-hidden bg-gray-50">
    <!-- Hero Section -->
    <section class="relative h-[80vh] flex items-center justify-center text-white">
      <div class="absolute inset-0 z-0">
        <img :src="imgHero" alt="Gmina Dobra" class="w-full h-full object-cover brightness-50" />
      </div>
      <div class="container mx-auto px-6 relative z-10 text-center" data-aos="fade-up">
        <h1 class="text-5xl md:text-7xl font-bold mb-4 font-Rubik uppercase tracking-tight">Gmina Dobra</h1>
        <p class="text-xl md:text-2xl font-light max-w-3xl mx-auto text-yellowMain">Twoje miejsce na bezpieczny i dynamiczny rozwój biznesu</p>
        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#about" class="bg-yellowMain text-navyBlue px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-white transition-colors shadow-lg">Poznaj Gminę</a>
          <a href="#contact" class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-navyBlue transition-all">Kontakt</a>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-navyBlue py-10 -mt-12 relative z-20 mx-4 md:mx-10 rounded-2xl shadow-2xl">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          <div v-for="stat in stats" :key="stat.label" class="space-y-2">
            <p class="text-yellowMain text-3xl font-bold">{{ stat.value }}</p>
            <p class="text-gray-300 text-xs uppercase tracking-widest font-medium">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About & Location -->
    <section id="about" class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <div class="lg:w-1/2 space-y-8" data-aos="fade-right">
            <div class="inline-block px-4 py-1 bg-yellowMain/20 text-navyBlue font-bold rounded-full text-sm uppercase">O Gminie</div>
            <h2 class="text-4xl font-bold text-navyBlue font-Rubik">Serce Wielkopolski i bliskość Łodzi</h2>
            <p class="text-gray-600 leading-relaxed text-lg">
              Gmina Dobra jest położona niedaleko wielu ważnych ośrodków miejskich i przemysłowych. Do stolicy Województwa Wielkopolskiego - Poznania dzieli nas ok. 100 km, natomiast do Łodzi (stolicy Województwa Łódzkiego) - 50 km.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div class="flex items-start gap-3">
                <i class="pi pi-check-circle text-yellowMain mt-1"></i>
                <div>
                  <h4 class="font-bold text-navyBlue">Dobra lokalizacja</h4>
                  <p class="text-sm text-gray-500">Dostępność komunikacyjna i bliskość rynków.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <i class="pi pi-check-circle text-yellowMain mt-1"></i>
                <div>
                  <h4 class="font-bold text-navyBlue">Zasoby ludzkie</h4>
                  <p class="text-sm text-gray-500">Młoda i ambitna populacja (śr. wiek 41,7 lat).</p>
                </div>
              </div>
            </div>
          </div>
          <div class="lg:w-1/2 relative" data-aos="fade-left">
            <img :src="imgLoc" alt="Mapa lokalizacji" class="rounded-3xl shadow-2xl relative z-10 border-4 border-gray-50" />
            <div class="absolute -top-10 -right-10 w-40 h-40 bg-yellowMain/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demographics & Work -->
    <section class="py-24 bg-gray-50 overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div class="lg:w-1/2 space-y-8" data-aos="fade-left">
            <div class="inline-block px-4 py-1 bg-navyBlue text-white font-bold rounded-full text-sm uppercase">Rynek Pracy</div>
            <h2 class="text-4xl font-bold text-navyBlue font-Rubik">Demografia i Rynek Pracy</h2>
            <p class="text-gray-600 leading-relaxed">
              59,6% mieszkańców gminy Dobra jest w wieku produkcyjnym. Atutem gminy są zasoby ludzkie oraz konkurencyjne koszty pracy w porównaniu do średniej krajowej.
            </p>
            <ul class="space-y-4">
              <li class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div class="w-12 h-12 bg-yellowMain/10 rounded-full flex items-center justify-center text-yellowMain">
                  <i class="pi pi-users text-xl"></i>
                </div>
                <div>
                  <p class="text-sm text-gray-400 uppercase font-bold tracking-tighter">Wiek produkcyjny</p>
                  <p class="text-xl font-bold text-navyBlue">59,6% mieszkańców</p>
                </div>
              </li>
              <li class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div class="w-12 h-12 bg-yellowMain/10 rounded-full flex items-center justify-center text-yellowMain">
                  <i class="pi pi-money-bill text-xl"></i>
                </div>
                <div>
                  <p class="text-sm text-gray-400 uppercase font-bold tracking-tighter">Średnia płaca (woj.)</p>
                  <p class="text-xl font-bold text-navyBlue">5 930,40 PLN</p>
                </div>
              </li>
            </ul>
          </div>
          <div class="lg:w-1/2" data-aos="zoom-in">
            <img :src="imgDemo1" alt="Wykresy demograficzne" class="rounded-3xl shadow-xl w-full" />
          </div>
        </div>
      </div>
    </section>

    <!-- Transport -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-navyBlue font-Rubik mb-4">Węzeł komunikacyjny</h2>
          <div class="w-24 h-1 bg-yellowMain mx-auto"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div class="bg-gray-50 p-10 rounded-3xl space-y-6" data-aos="fade-right">
            <h3 class="text-2xl font-bold text-navyBlue">Dojazd i Transport</h3>
            <p class="text-gray-600">Przez teren gminy przebiega droga krajowa 83. Bliskość autostrad zapewnia szybkie połączenie z całym krajem i Europą.</p>
            <div class="space-y-4 mt-8">
              <div class="flex items-center gap-4">
                <div class="bg-navyBlue text-white p-2 rounded-lg"><i class="pi pi-car"></i></div>
                <span class="font-bold">Droga Krajowa 83</span>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-navyBlue text-white p-2 rounded-lg"><i class="pi pi-send"></i></div>
                <span class="font-bold">Poznań 100 km | Łódź 50 km</span>
              </div>
            </div>
          </div>
          <div data-aos="fade-left">
            <img :src="imgTransport" alt="Transport" class="rounded-3xl shadow-xl object-cover h-full w-full" />
          </div>
        </div>
      </div>
    </section>

    <!-- Support Section -->
    <section class="py-24 bg-navyBlue text-white">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <div class="lg:w-1/2" data-aos="fade-right">
             <img :src="imgSupport" alt="Wsparcie inwestora" class="rounded-3xl shadow-2xl brightness-90" />
          </div>
          <div class="lg:w-1/2 space-y-8" data-aos="fade-left">
            <h2 class="text-4xl font-bold font-Rubik">Wsparcie dla inwestora</h2>
            <p class="text-gray-300 leading-relaxed text-lg">
              Gmina Dobra zapewnia profesjonalną i kompleksową obsługę. Inwestorzy mogą liczyć na pełne informacje o danych planistycznych, bazie terenów inwestycyjnych oraz zwolnienia z CIT.
            </p>
            <div class="space-y-6">
              <div class="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h4 class="text-yellowMain font-bold text-xl mb-2">10 Lat Zwolnienia z CIT</h4>
                <p class="text-sm text-gray-400">Liczba lat zwolnienia z podatku CIT w ramach Łódzkiej Specjalnej Strefy Ekonomicznej.</p>
              </div>
              <div class="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h4 class="text-yellowMain font-bold text-xl mb-2">35% Intensywności Pomocy</h4>
                <p class="text-sm text-gray-400">Pomoc publiczna dla średnich przedsiębiorstw w regionie.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Invest Grid -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-navyBlue font-Rubik mb-4">Dlaczego warto zainwestować?</h2>
          <p class="text-gray-500 max-w-2xl mx-auto">Gmina Dobra to nie tylko lokalizacja, to przede wszystkim ludzie i klimat sprzyjający biznesowi.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="reason in reasons" :key="reason.title" 
               class="p-8 bg-gray-50 rounded-3xl hover:bg-yellowMain transition-all duration-300 group"
               data-aos="fade-up">
            <h3 class="text-xl font-bold text-navyBlue mb-4 group-hover:text-navyBlue transition-colors">{{ reason.title }}</h3>
            <p class="text-gray-600 group-hover:text-navyBlue/80 transition-colors leading-relaxed">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA / Future -->
    <section class="py-24 bg-yellowMain relative overflow-hidden">
      <div class="container mx-auto px-6 text-center relative z-10" data-aos="zoom-in">
        <h2 class="text-4xl md:text-5xl font-bold text-navyBlue font-Rubik mb-6">Już niedługo nowa oferta terenów!</h2>
        <p class="text-xl text-navyBlue/80 mb-10 max-w-2xl mx-auto">Już niedługo pojawi się kompleksowa oferta terenów z terenu naszej gminy. Bądź na bieżąco!</p>
        <a href="#contact" class="bg-navyBlue text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl inline-block">Zapisz się na powiadomienie</a>
      </div>
      <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/20 rounded-full"></div>
    </section>

    <!-- Contact -->
    <section id="contact" class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row gap-16">
          <div class="lg:w-1/2" data-aos="fade-right">
            <h2 class="text-4xl font-bold text-navyBlue font-Rubik mb-6">Skontaktuj się z nami</h2>
            <p class="text-gray-600 mb-10">Jesteśmy do Twojej dyspozycji. Chętnie odpowiemy na wszystkie pytania dotyczące możliwości inwestycyjnych w Gminie Dobra.</p>
            
            <div class="space-y-6">
              <div class="flex items-center gap-6">
                <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-yellowMain text-2xl shadow-sm">
                  <i class="pi pi-map-marker"></i>
                </div>
                <div>
                  <p class="text-xs uppercase text-gray-400 font-bold tracking-widest">Adres</p>
                  <p class="text-lg font-bold text-navyBlue">Plac Wojska Polskiego 10, 62-730 Dobra</p>
                </div>
              </div>
              <div class="flex items-center gap-6">
                <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-yellowMain text-2xl shadow-sm">
                  <i class="pi pi-phone"></i>
                </div>
                <div>
                  <p class="text-xs uppercase text-gray-400 font-bold tracking-widest">Telefon</p>
                  <p class="text-lg font-bold text-navyBlue">+48 63 279 90 23</p>
                </div>
              </div>
            </div>
          </div>
          <div class="lg:w-1/2 bg-gray-50 p-10 rounded-3xl" data-aos="fade-left">
            <form class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Imię i nazwisko" class="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-yellowMain" />
                <input type="email" placeholder="E-mail" class="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-yellowMain" />
              </div>
              <input type="text" placeholder="Temat" class="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-yellowMain" />
              <textarea placeholder="Wiadomość" rows="4" class="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-yellowMain"></textarea>
              <button class="w-full bg-navyBlue text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-yellowMain hover:text-navyBlue transition-all shadow-lg">Wyślij wiadomość</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* No extra styles needed as we use Tailwind and theme colors */
</style>
