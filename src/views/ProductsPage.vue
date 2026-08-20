<script setup>

  //console.log('test')

  import Product from '@/components/AllProducts.vue'
  import { useProductsStore } from '@/stores/products'
  import { onMounted } from 'vue';
  import { storeToRefs } from 'pinia';

  const productsStore = useProductsStore()

  const { allProducts: products } = storeToRefs(productsStore)

  onMounted(async () => {
    await productsStore.getApiProducts()
    //todos.value = todosStore.allTodos
  })


</script>


<template>

  <h2>Produits</h2>

  <div class="products-wrapper">
    <ul class="products-list">
      <li class="products-item" v-for="(item,index) in products">
        <Product :item="item" :index="index"></Product>
      </li>
    </ul>
  </div>

</template>


<style scoped>
  
  .products-item {
    border: 1px solid black;
  }

</style>