import { createRouter, createWebHistory } from 'vue-router'
import CalendarHomeView from '../views/CalendarHomeView.vue'
import ItemCreateView from '../views/ItemCreateView.vue'
import ItemEditView from '../views/ItemEditView.vue'
import ItemDetailView from '../views/ItemDetailView.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: CalendarHomeView
    },
    {
      path: '/create',
      name: 'create',
      component: ItemCreateView
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: ItemEditView
    },
    {
      path: '/detail/:id',
      name: 'detail',
      component: ItemDetailView
    }
  ]
})

export default router