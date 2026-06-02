import { createRouter, createWebHistory } from 'vue-router'
import DetalhesView from '@/views/DetalhesView.vue'
import CadastroView from '@/views/CadastroView.vue'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomeView
    },
    {
      path: '/agendamento/:id',
      component: DetalhesView
    },
    {
      path: '/cadastro',
      component: CadastroView
    }
  ]
})

export default router
