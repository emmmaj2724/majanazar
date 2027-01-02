import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import DalandanPage from '../views/DalandanPage.vue'
import ChiliPage from '../views/ChiliPage.vue'
import SitawPage from '../views/SitawPage.vue'
import DairyPage from '../views/DairyPage.vue'
import OkraPage from '../views/OkraPage.vue'
import CertificatesPage from '../views/CertificatePage.vue'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'dashboard', component: Dashboard },
        { path: '/fruit-vege/dalandan', name: 'dalandan', component: DalandanPage },
        { path: '/fruit-vege/chili', name: 'chili', component: ChiliPage },
        { path: '/fruit-vege/sitaw', name: 'sitaw', component: SitawPage },
        { path: '/fruit-vege/okra', name: 'okra', component: OkraPage },
        { path: '/dairy-farmer', name: 'dairy', component: DairyPage },
        { path: '/certificates', component: CertificatesPage },
    ],
    scrollBehavior() {
        return { top: 0 }
    },
})

export default router