<script setup>
import { ref, onMounted } from "vue";
import { getFrontpageData } from "@/services/api";

const address = ref("ul. Legionów Polskich 1/11\n62-700 Turek");
const phone = ref("+48 603-386-856");
const email = ref("biuro.junkiert@gmail.com");
const workingHours = ref("Poniedziałek - Piątek, 9:00 - 11:00");
const mapEmbed = ref("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2455.4950391636216!2d18.505378878104683!3d52.01607875514588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471b18ac09b15555%3A0x83f201ab3ad04c25!2sLegion%C3%B3w%20Polskich%201%2F11%2C%2062-700%20Turek!5e0!3m2!1sen!2spl!4v1736535749725!5m2!1sen!2spl");

// Form State
const formData = ref({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
});
const loading = ref(false);
const successMsg = ref("");
const errorMsg = ref("");

const submitForm = async () => {
  loading.value = true;
  successMsg.value = "";
  errorMsg.value = "";
  
  try {
    const API_URL = import.meta.env.VITE_API_URL || '/api';
    const response = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData.value)
    });
    
    const result = await response.json();
    if (response.ok && result.success) {
      successMsg.value = result.message;
      formData.value = { name: "", email: "", phone: "", subject: "", message: "" };
    } else {
      errorMsg.value = result.message || "Wystąpił błąd podczas wysyłania wiadomości.";
    }
  } catch (err) {
    errorMsg.value = "Nie udało się połączyć z serwerem. Spróbuj ponownie później.";
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  const data = await getFrontpageData();
  if (data) {
    if (data.contact) {
      address.value = data.contact.address || address.value;
      phone.value = data.contact.phone || phone.value;
      email.value = data.contact.email || email.value;
      workingHours.value = data.contact.workingHours || workingHours.value;
      mapEmbed.value = data.contact.googleMapsEmbed || mapEmbed.value;
    }
  }
});
</script>

<template>
  <section id="contact" class="bg-gray-50 py-24">
    <div class="container mx-auto px-6">
      <div class="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
        <div class="flex flex-col lg:flex-row">
          
          <!-- Left Side: Content & Form -->
          <div class="lg:w-7/12 flex flex-col">
            <!-- Contact Info Top -->
            <div class="px-6 py-12 md:p-12 lg:p-16 bg-navyBlue text-white">
              <h2 class="text-yellowMain font-bold uppercase tracking-widest text-sm mb-4">Skontaktuj się z nami</h2>
              <h1 class="text-3xl md:text-5xl font-bold font-Rubik mb-10">Zacznijmy współpracę</h1>
              
              <div class="space-y-8">
                <!-- Address -->
                <div class="flex items-center gap-6 group">
                  <div class="w-12 h-12 bg-white/10 rounded-2xl flex-shrink-0 flex justify-center items-center group-hover:bg-yellowMain transition-colors duration-300">
                    <i class="pi pi-map-marker text-xl text-yellowMain group-hover:text-navyBlue"></i>
                  </div>
                  <div>
                    <h3 class="text-yellowMain font-bold text-xs mb-1 uppercase tracking-[0.2em] opacity-80">Adres biura</h3>
                    <p class="text-gray-100 text-lg whitespace-pre-line leading-snug">{{ address }}</p>
                  </div>
                </div>

                <!-- Phone -->
                <div class="flex items-center gap-6 group">
                  <div class="w-12 h-12 bg-white/10 rounded-2xl flex-shrink-0 flex justify-center items-center group-hover:bg-yellowMain transition-colors duration-300">
                    <i class="pi pi-phone text-xl text-yellowMain group-hover:text-navyBlue"></i>
                  </div>
                  <div>
                    <h3 class="text-yellowMain font-bold text-xs mb-1 uppercase tracking-[0.2em] opacity-80">Telefon bezpośredni</h3>
                    <a :href="'tel:' + phone" class="text-2xl md:text-3xl font-bold hover:text-yellowMain transition-colors font-Rubik tracking-tight">
                      {{ phone }}
                    </a>
                  </div>
                </div>

                <!-- Email -->
                <div class="flex items-center gap-6 group">
                  <div class="w-12 h-12 bg-white/10 rounded-2xl flex-shrink-0 flex justify-center items-center group-hover:bg-yellowMain transition-colors duration-300">
                    <i class="pi pi-envelope text-xl text-yellowMain group-hover:text-navyBlue"></i>
                  </div>
                  <div>
                    <h3 class="text-yellowMain font-bold text-xs mb-1 uppercase tracking-[0.2em] opacity-80">E-mail</h3>
                    <a :href="'mailto:' + email" class="text-lg md:text-xl font-medium hover:text-yellowMain transition-colors break-all">
                      {{ email }}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Working Hours -->
              <div class="mt-12 pt-8 border-t border-white/10 flex items-center gap-4 text-gray-400 font-medium">
                <div class="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                  <i class="pi pi-calendar-clock text-yellowMain"></i>
                  <span class="text-sm">Godziny otwarcia: {{ workingHours }}</span>
                </div>
              </div>
            </div>

            <!-- Form Bottom -->
            <div class="p-8 md:p-12 lg:p-16 bg-white flex-grow">
              <h3 class="text-2xl font-bold text-navyBlue font-Rubik mb-8">Napisz do nas bezpośrednio</h3>
              
              <form @submit.prevent="submitForm" class="space-y-4 max-w-2xl">
                <div class="flex flex-col gap-4">
                  <input v-model="formData.name" type="text" placeholder="Imię i nazwisko" required
                    class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 focus:border-yellowMain focus:outline-none transition-colors text-sm">
                  
                  <input v-model="formData.email" type="email" placeholder="Twój e-mail" required
                    class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 focus:border-yellowMain focus:outline-none transition-colors text-sm">
                  
                  <input v-model="formData.phone" type="text" placeholder="Telefon (opcjonalnie)"
                    class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 focus:border-yellowMain focus:outline-none transition-colors text-sm">
                  
                  <input v-model="formData.subject" type="text" placeholder="Temat" required
                    class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 focus:border-yellowMain focus:outline-none transition-colors text-sm">
                  
                  <textarea v-model="formData.message" placeholder="Treść wiadomości..." rows="4" required
                    class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 focus:border-yellowMain focus:outline-none transition-colors text-sm"></textarea>
                </div>
                
                <button type="submit" :disabled="loading"
                  class="w-full bg-yellowMain text-navyBlue font-extrabold py-4 rounded-xl hover:shadow-lg transform transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest text-sm">
                  <i v-if="loading" class="pi pi-spin pi-spinner"></i>
                  {{ loading ? 'Wysyłanie...' : 'Wyślij wiadomość' }}
                </button>

                <!-- Success/Error Feedback -->
                <p v-if="successMsg" class="mt-4 p-4 bg-green-50 text-green-700 rounded-xl text-sm font-medium border border-green-100">
                  <i class="pi pi-check-circle mr-2"></i> {{ successMsg }}
                </p>
                <p v-if="errorMsg" class="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                  <i class="pi pi-exclamation-triangle mr-2"></i> {{ errorMsg }}
                </p>
              </form>
            </div>
          </div>

          <!-- Right Side: Full Height Map -->
          <div class="lg:w-5/12 min-h-[450px] lg:min-h-full relative">
            <iframe
              :src="mapEmbed"
              width="100%" height="100%" style="border: 0" allowfullscreen="" loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="absolute inset-0 grayscale contrast-[1.1] hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
