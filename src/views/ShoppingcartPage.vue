<script setup>

  //console.log('test')

  import { useCartStore } from '@/stores/shoppingcart';
  import { storeToRefs } from 'pinia';

  const cartStore = useCartStore()

  const { allCartProducts: products } = storeToRefs(cartStore)

</script>


<template>

  <h2>Panier</h2>

</template>