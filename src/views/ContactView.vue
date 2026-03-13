<script setup>
import { ref, onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

import { updateMetaTags } from "@/utils/seo";

onMounted(() => {
  AOS.init({ duration: 800, once: true });
  updateMetaTags(
    "Kontakt - Portal Inwestycyjny Gminy Dobra",
    "Skontaktuj się z Urzędem Miejskim w Dobrej w sprawach inwestycyjnych. Jesteśmy do Twojej dyspozycji."
  );
});

// Gmina Dobra Data
const address = "Plac Wojska Polskiego 10, 62-730 Dobra";
const phone = "+48 63 279 90 23";
const email = "sekretariat@dobra24.pl"; // Assuming email or placeholder
const workingHours = "Pn-Pt: 7:30 - 15:30";
const mapEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2460.672793740286!2d18.61488131578508!3d51.92135597970535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ac5a20108321d%3A0x6907409951816527!2sUrząd%20Miejski%20w%20Dobrej!5e0!3m2!1spl!2spl!4v1679999999999!5m2!1spl!2spl";
</script>

<template>
  <div class="bg-gray-50 min-h-screen">
    <!-- Header -->
    <section class="bg-navyBlue py-20 text-white text-center">
      <h1 class="text-4xl md:text-5xl font-bold font-Rubik uppercase tracking-widest" data-aos="fade-down">Kontakt</h1>
      <div class="w-24 h-1 bg-yellowMain mx-auto mt-6"></div>
      <p class="mt-4 text-gray-300">Urząd Miejski w Dobrej</p>
    </section>

    <!-- Content -->
    <section class="py-20 container mx-auto px-6">
      <div class="flex flex-col lg:flex-row gap-12">
        
        <!-- Info Card -->
        <div class="lg:w-1/3 space-y-8" data-aos="fade-right">
          <div class="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-yellowMain">
            <h3 class="text-xl font-bold text-navyBlue mb-6 border-b border-gray-100 pb-4">Dane Teleadresowe</h3>
            
            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="bg-navyBlue/5 p-3 rounded-lg text-navyBlue"><i class="pi pi-map-marker text-xl"></i></div>
                <div>
                  <p class="text-sm text-gray-400 font-bold uppercase tracking-wider">Adres</p>
                  <p class="text-navyBlue font-medium">{{ address }}</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="bg-navyBlue/5 p-3 rounded-lg text-navyBlue"><i class="pi pi-phone text-xl"></i></div>
                <div>
                  <p class="text-sm text-gray-400 font-bold uppercase tracking-wider">Telefon</p>
                  <p class="text-navyBlue font-medium">{{ phone }}</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="bg-navyBlue/5 p-3 rounded-lg text-navyBlue"><i class="pi pi-envelope text-xl"></i></div>
                <div>
                  <p class="text-sm text-gray-400 font-bold uppercase tracking-wider">E-mail</p>
                  <p class="text-navyBlue font-medium break-all">{{ email }}</p>
                </div>
              </div>
              
              <div class="flex items-start gap-4">
                <div class="bg-navyBlue/5 p-3 rounded-lg text-navyBlue"><i class="pi pi-clock text-xl"></i></div>
                <div>
                  <p class="text-sm text-gray-400 font-bold uppercase tracking-wider">Godziny pracy</p>
                  <p class="text-navyBlue font-medium">{{ workingHours }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Map & Form -->
        <div class="lg:w-2/3 space-y-8" data-aos="fade-left">
            <!-- Map -->
            <div class="h-80 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                <iframe :src="mapEmbed" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
            </div>

            <!-- Simple Form -->
            <div class="bg-white p-8 rounded-2xl shadow-lg">
                <h3 class="text-2xl font-bold text-navyBlue mb-6">Formularz kontaktowy</h3>
                <form class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Imię i nazwisko" class="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-yellowMain transition-colors">
                    <input type="email" placeholder="Adres e-mail" class="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-yellowMain transition-colors">
                    <input type="text" placeholder="Temat wiadomości" class="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-yellowMain transition-colors md:col-span-2">
                    <textarea placeholder="Treść wiadomości" rows="4" class="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-yellowMain transition-colors md:col-span-2"></textarea>
                    <button class="bg-navyBlue text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-yellowMain hover:text-navyBlue transition-all shadow-lg md:col-span-2">Wyślij wiadomość</button>
                </form>
            </div>
        </div>

      </div>
    </section>
  </div>
</template>
