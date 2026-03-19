import { createRouter, createWebHistory } from 'vue-router';
import PokeList from '../views/PokeList.vue';
import PokeDetails from '../views/PokeDetails.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'list',
      component: PokeList
    },
    {
      path: '/pokemon/:id',
      name: 'details',
      component: PokeDetails
    }
  ]
});

export default router;