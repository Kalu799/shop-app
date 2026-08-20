<script setup>

  import {RouterLink,RouterView} from 'vue-router'

  import { useCartStore } from '@/stores/shoppingcart';
  import { storeToRefs } from 'pinia';
  const cartStore = useCartStore()
  const { allCartProducts: products } = storeToRefs(cartStore)

  //console.log(products.value.length)

</script>

<template>

  <header>
    <h1>MyShop</h1>
    <nav>
      <RouterLink to="/">Produits</RouterLink>
      |
      <RouterLink to="/favoris">Favoris</RouterLink>
      |
      <RouterLink to="/profile">Profile</RouterLink>
      |
      <RouterLink to="/panier">Panier ({{ products.length }})</RouterLink>
    </nav>
  </header>

  <div class="wrapper">
    <router-view></router-view>
  </div>

</template>

<style scoped>

  .router-link-active {
    color: red;
  }

</style>
