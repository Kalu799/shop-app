<script setup>

  import { ref, computed } from 'vue';
  import { useCartStore } from '@/stores/shoppingcart';
  import { storeToRefs } from 'pinia';

  const props = defineProps(['item', 'index'])

  const txtBtnPanier = computed(() => {return cartProducts.value.some(product => product.id === props.item.id) ? ref('Supprimer du panier') : ref('Ajouter au panier')})

  const cartStore = useCartStore()

  const { allCartProducts: cartProducts } = storeToRefs(cartStore)
  //console.log(cartProducts.value)

  const emits = defineEmits(['supprimerDuPanier', 'ajouterAuPanier'])

  const gestionPanier = () => {

    // le produit est déjà dans le panier => on veut le supp
    if(cartProducts.value.some(product => product.id === props.item.id)) {
      const productIndex = cartProducts.value.findIndex(product => product.id === props.item.id)
      //console.log(productIndex)
      if(confirm('Êtes-vous sûr de vouloir supprimer cet article de votre panier ?'))
      emits('supprimerDuPanier', productIndex)
    }

    // le produit n'est pas dans le panier => on veut l'ajouter
    else {
      emits('ajouterAuPanier', props.item)
    }

  }

</script>


<template>

  <div>
    <p>{{ item.title }}</p>
    <p>description : {{ item.description }}</p>
    <p>{{ item.price }} €</p>
    <img :src="item.photo" :alt="item.description">

    <br>

    <button @click.prevent="gestionPanier">{{ txtBtnPanier }}</button>

    <br>

    <button>Ajouter aux favoris</button>

  </div>

</template>


<style scoped>

  img {
    max-width: 10rem;
  }

</style>