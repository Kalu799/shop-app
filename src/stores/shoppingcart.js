import { defineStore } from "pinia";

// fct pour utiliser le store
export const useCartStore = defineStore('cart', {
  // state = objet avec les données
  state: () => ({
    cartProducts:[
      {"id":12,"title":"Test du panier","description":"l","price":6,"photo":"https://i.ibb.co/qdHmbWJ/mesh-genova.jpg","created_at":"2026-08-20 12:16:25"}
    ],
  }),
  // méthodes getters
  getters: {
    allCartProducts: (state) => {return state.cartProducts}
  },
  // méthodes setters
  actions: {

  },
})