import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import DalandanPage from '../views/DalandanPage.vue'
import ChiliPage from '../views/ChiliPage.vue'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'dashboard', component: Dashboard },
        { path: '/fruit-vege/dalandan', name: 'dalandan', component: DalandanPage },
        { path: '/fruit-vege/chili', name: 'chili', component: ChiliPage },
        { path: '/fruit-vege/papaya', name: 'papaya', component: DalandanPage },
        { path: '/fruit-vege/okra', name: 'okra', component: DalandanPage },
        { path: '/buffalo-training', name: 'buffalo', component: DalandanPage },
        { path: '/swine-training', name: 'swine', component: DalandanPage },
    ]
})

export default router