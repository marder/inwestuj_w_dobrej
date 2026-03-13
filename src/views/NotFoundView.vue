<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-50">
    <h1 class="text-9xl font-black text-navyBlue/10 mb-4 tracking-tighter">404</h1>
    <h2 class="text-3xl font-black text-gray-800 mb-6 uppercase tracking-widest font-Montserrat">Strona nie została znaleziona</h2>
    <p class="text-gray-500 mb-10 max-w-md mx-auto">Przepraszamy, ale strona, której szukasz, nie istnieje lub została przeniesiona.</p>
    <RouterLink to="/" class="bg-navyBlue text-white px-10 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl">
      Wróć do strony głównej
    </RouterLink>
  </div>
</template>
