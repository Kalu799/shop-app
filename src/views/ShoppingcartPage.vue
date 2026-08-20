<script setup>

  //console.log('test')

  import { useCartStore } from '@/stores/shoppingcart';
  import { storeToRefs } from 'pinia';
  import Product from '@/components/AllProducts.vue'

  const cartStore = useCartStore()

  const { allCartProducts: products } = storeToRefs(cartStore)

  //console.log(products)

  const addToCart = (payload) => {cartStore.addToCart(payload)}

  const delFromCart = (payload) => {cartStore.delFromCart(payload)}

</script>


<template>

  <h2>Panier</h2>

  <div class="products-wrapper">
    <div class="products-item" v-for="(item, index) in products">
      <Product :item="item" :index="index" @ajouterAuPanier="addToCart" @supprimerDuPanier="delFromCart"></Product>
    </div>
  </div>

</template>


<style scoped>

  .products-wrapper {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    flex-basis: 10rem;
  }
  
  .products-item {
    border: 1px solid black;
    padding: .5rem;
  }

</style>