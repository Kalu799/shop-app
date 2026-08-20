import { createRouter, createWebHistory } from 'vue-router'

import ProductsPage from '@/views/ProductsPage.vue'
import FavoritesPage from '@/views/FavoritesPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import ShoppingcartPage from '@/views/ShoppingcartPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: "Products",
      path: "/",
      component: ProductsPage
    },
    {
      name: "Favorites",
      path: "/favoris",
      component: FavoritesPage
    },
    {
      name: "Profile",
      path: "/profile",
      component: ProfilePage
    },
    {
      name: "ShoppingCart",
      path: "/panier",
      component: ShoppingcartPage
    },
  ],
})

export default router
