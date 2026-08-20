<script setup>

  //console.log('test')

  import Product from '@/components/AllProducts.vue'
  import { useProductsStore } from '@/stores/products'
  import { onMounted, computed, ref } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useCartStore } from '@/stores/shoppingcart';

  const productsStore = useProductsStore()

  const cartStore = useCartStore()

  const { allProducts: products } = storeToRefs(productsStore)

  // var vide liée a input search
  const filtre = ref('')
  // var de la team qui réagis aux modifs
  const productsFiltred = computed(() => {
    // const de la recherche mise en minuscule
    const recherche = filtre.value.toLowerCase()
    // si la recherche n'est pas assée longue, on renvois l'array de team complet
    if (recherche.length <= 0) {
      return products.value
    }
    // sinon on filtre -> .filter() sur array
    return products.value.filter((item) => {
      return (
        // on check sur chaque item de l'array 'team' si le pseudo ou la fonction en minuscule incluent la recherche -> .includes() sur string
        item.title.toLowerCase().includes(recherche) ||
        item.description.toLowerCase().includes(recherche)
      )
    })
  })

  const addToCart = (payload) => {cartStore.addToCart(payload)}

  const delFromCart = (payload) => {cartStore.delFromCart(payload)}

  onMounted(async () => {
    await productsStore.getApiProducts()
    //todos.value = todosStore.allTodos
  })


</script>


<template>

  <h2>Produits</h2>

  <div class="search-wrapper">
    <input type="search" v-model="filtre" placeholder="Rechercher">
  </div>

  <br>

  <div class="products-wrapper">
    <div class="products-item" v-for="(item, index) in productsFiltred">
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