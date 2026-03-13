import { createRouter, createWebHistory } from "vue-router";
import NewHomeView from "@/views/NewHomeView.vue";
import AboutGminaView from "@/views/AboutGminaView.vue";
import InvestmentOfferView from "@/views/InvestmentOfferView.vue";
import ContactView from "@/views/ContactView.vue";
import NotFoundView from "@/views/NotFoundView.vue";

// Retain other views if necessary, or comment them out if they are strictly legacy "Junkiert" stuff
// The user said "leave Contact, About (change to O Gminie)".
// I'll keep the others but hide them from the nav for now, or just focus on the requested structure.

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    },
    routes: [
        {
            path: '/',
            name: 'home',
            component: NewHomeView
        },
        {
            path: '/o-gminie',
            name: 'about-gmina',
            component: AboutGminaView
        },
        {
            path: '/oferta-inwestycyjna',
            name: 'investment-offer',
            component: InvestmentOfferView
        },
        {
            path: '/kontakt',
            name: 'contact',
            component: ContactView
        },
        // Legacy routes (optional, keeping them accessible if needed but not primary)
        // { path: '/old-home', component: () => import("@/views/HomeView.vue") },
        // { path: '/status', component: () => import("@/views/OrderStatusView.vue") },
        // { path: '/blog', component: () => import("@/views/BlogView.vue") },
        
        {
            path: '/:catchAll(.*)',
            name: 'not-found',
            component: NotFoundView
        },
    ]
})

export default router;