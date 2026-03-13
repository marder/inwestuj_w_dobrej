<script setup>
import { RouterLink, useRoute } from "vue-router";
import { ref, onMounted, onUnmounted } from "vue";

const route = useRoute();
const isMenuOpen = ref(false);
const isScrolled = ref(false);

const address = "Plac Wojska Polskiego 10, 62-730 Dobra";
const phone = "+48 63 279 90 23";
const workingHours = "Pn-Pt: 7:30 - 15:30";

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  if (isMenuOpen.value) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
};

const closeMenu = () => {
  isMenuOpen.value = false;
  document.body.style.overflow = '';
};

const isActiveLink = (routePath) => {
  return route.path === routePath;
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.body.style.overflow = '';
});
</script>

<template>
  <header class="fixed top-0 left-0 w-full z-[100] transition-all duration-300">
    <!-- Top Bar (Clean Gray) -->
    <div 
      class="bg-gray-50 border-b border-gray-200 text-gray-500 text-[11px] transition-all duration-300 overflow-hidden hidden md:block"
      :class="isScrolled ? 'h-0 opacity-0' : 'h-10 opacity-100'"
    >
      <div class="container mx-auto px-10 h-full flex justify-between items-center uppercase tracking-widest font-bold">
        <div class="flex space-x-8 items-center">
          <div class="flex items-center gap-2">
            <i class="pi pi-map-marker text-navyBlue"></i>
            <span>{{ address }}</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="pi pi-clock text-navyBlue"></i>
            <span>{{ workingHours }}</span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <i class="pi pi-phone text-navyBlue"></i>
          <a :href="'tel:' + phone" class="hover:text-navyBlue transition-colors">{{ phone }}</a>
        </div>
      </div>
    </div>

    <!-- Main Navigation (White) -->
    <nav 
      class="w-full transition-all duration-300 bg-white border-b border-gray-100"
      :class="isScrolled ? 'py-2 shadow-xl' : 'py-4 md:py-6'"
    >
      <div class="container mx-auto px-4 md:px-10">
        <div class="flex items-center justify-between">
          <!-- Logo & Title -->
          <RouterLink to="/" class="flex items-center gap-3 group" @click="closeMenu">
            <div class="w-11 h-11 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform overflow-hidden border border-gray-100">
              <img src="/favicon.png" alt="Logo" class="w-8 h-8 object-contain" />
            </div>
            
            <div class="leading-tight border-l pl-3 border-gray-200">
              <span class="block font-bold text-gray-800 text-sm lg:text-xl tracking-tighter">
                Gmina <span class="text-navyBlue">Dobra</span>
              </span>
              <span class="hidden lg:block text-[10px] text-gray-400 uppercase tracking-[0.2em] font-extrabold">
                Oferta Inwestycyjna
              </span>
            </div>
          </RouterLink>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center space-x-1 lg:space-x-2">
            <RouterLink 
              v-for="link in [
                { path: '/', label: 'Główna' },
                { path: '/o-gminie', label: 'O Gminie' },
                { path: '/oferta-inwestycyjna', label: 'Oferta Inwestycyjna' }
              ]" 
              :key="link.path"
              :to="link.path"
              class="px-4 py-2 font-Montserrat font-bold uppercase text-[10px] lg:text-[12px] tracking-widest transition-all duration-300 rounded-lg"
              :class="isActiveLink(link.path) ? 'text-navyBlue bg-gray-50' : 'text-gray-500 hover:text-navyBlue hover:bg-gray-50'"
            >
              {{ link.label }}
            </RouterLink>

            <!-- CTA Button -->
            <RouterLink to="/kontakt"
              class="ml-4 px-8 py-3 font-Montserrat font-bold text-[11px] lg:text-[12px] uppercase tracking-[0.2em] text-white bg-navyBlue rounded-lg shadow-lg hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300">
              Kontakt
            </RouterLink>
          </div>
          
          <!-- Hamburger Icon -->
          <button 
            @click="toggleMenu"
            class="block md:hidden focus:outline-none z-[110] relative w-8 h-8 hamburger"
            :class="{ 'open': isMenuOpen }"
          >
            <span class="hamburger-top"></span>
            <span class="hamburger-middle"></span>
            <span class="hamburger-bottom"></span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <div class="md:hidden">
      <div 
        v-if="isMenuOpen" 
        @click="closeMenu"
        class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[105] transition-opacity duration-300"
      ></div>

      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform translate-x-full"
        enter-to-class="transform translate-x-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-x-0"
        leave-to-class="transform translate-x-full"
      >
        <div 
          v-if="isMenuOpen"
          class="fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-white shadow-2xl z-[108] p-10 flex flex-col pt-24 overflow-y-auto"
        >
          <div class="flex flex-col space-y-4">
            <p class="text-[10px] text-gray-400 uppercase tracking-widest font-black mb-4">Nawigacja</p>
            <RouterLink 
              v-for="link in [
                { path: '/', label: 'Główna', icon: 'pi-home' },
                { path: '/o-gminie', label: 'O Gminie', icon: 'pi-info-circle' },
                { path: '/oferta-inwestycyjna', label: 'Oferta Inwestycyjna', icon: 'pi-chart-line' },
                { path: '/kontakt', label: 'Kontakt', icon: 'pi-envelope' }
              ]" 
              :key="link.path"
              :to="link.path" 
              @click="closeMenu" 
              class="text-lg font-bold uppercase flex items-center gap-6 p-4 rounded-xl transition-all"
              :class="isActiveLink(link.path) ? 'bg-navyBlue text-white' : 'text-gray-800 hover:bg-gray-50'"
            >
              <i :class="['pi', link.icon, 'text-xl']"></i>
              {{ link.label }}
            </RouterLink>
          </div>
        </div>
      </Transition>
    </div>
  </header>
  
  <!-- Spacer (To prevent content from going under the fixed header) -->
  <div class="h-[88px] md:h-[144px]" :class="{ 'md:h-[104px]': isScrolled }"></div>
</template>

<style scoped>
.hamburger-top, .hamburger-middle, .hamburger-bottom {
  height: 2px;
  width: 100%;
  border-radius: 4px;
}
.open .hamburger-top { transform: translateY(7px) rotate(45deg); }
.open .hamburger-middle { opacity: 0; }
.open .hamburger-bottom { transform: translateY(-7px) rotate(-45deg); }
</style>
