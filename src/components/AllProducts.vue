<script setup>

  const props = defineProps(['item', 'index'])

</script>


<template>

  <div>
    <p>{{ item.title }}</p>
    <p>{{ item.description }}</p>
    <p>{{ item.price }}</p>
    <img :src="item.photo" :alt="item.description">

    <button>Ajouter au panier</button>

    <button>Ajouter aux favoris</button>

  </div>

</template>


<style scoped>

  img {
    max-width: 10rem;
  }

</style>