<script setup>

  import {RouterLink,RouterView} from 'vue-router'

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
      <RouterLink to="/panier">Panier</RouterLink>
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
