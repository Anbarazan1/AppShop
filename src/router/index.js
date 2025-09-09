import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Shop from '../views/Shop.vue';
import ProductView from '../views/ProductView.vue';
import Cart from '../views/Cart.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/shop', name: 'Shop', component: Shop },
  { path: '/product/:id', name: 'ProductView', component: ProductView, props: true },
  { path: '/cart', name: 'Cart', component: Cart }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});


export default router;
