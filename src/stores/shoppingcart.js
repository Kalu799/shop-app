import { defineStore } from "pinia";

// fct pour utiliser le store
export const useCartStore = defineStore('cart', {
  // state = objet avec les données
  state: () => ({
    cartProducts:[],
  }),
  // méthodes getters
  getters: {
    allCartProducts: (state) => {return state.cart}
  },
  // méthodes setters
  actions: {

  },
})