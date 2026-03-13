<script setup>
import { onMounted } from "vue";
import Help from "@/components/Help.vue";
import About from "@/components/About.vue";
import CTA from "@/components/CTA.vue";
import Contact from "@/components/Contact.vue";
import Carousel from "@/components/Carousel.vue";
import LatestPosts from "@/components/LatestPosts.vue";
import { getFrontpageData, getPageData } from "@/services/api";
import { updateMetaTags } from "@/utils/seo";

onMounted(async () => {
  const pageData = await getPageData('home');
  const frontData = await getFrontpageData();
  
  if (pageData) {
    updateMetaTags(
      pageData.metaTitle || 'Strona Główna - JUNKIERT INVESTMENT', 
      pageData.metaDescription || 'Profesjonalne usługi geodezyjne i kartograficzne.'
    );
  } else if (frontData) {
    updateMetaTags(
      frontData.metaTitle || 'Strona Główna - JUNKIERT INVESTMENT', 
      frontData.metaDescription || 'Profesjonalne usługi geodezyjne i kartograficzne.'
    );
  }
});
</script>

<template>
    <Carousel />
    <Help data-aos="fade-up" />
    <About data-aos="fade-up" />
    <LatestPosts data-aos="fade-up" />
    <CTA data-aos="fade-up" />
    <Contact data-aos="fade-up" />
</template>