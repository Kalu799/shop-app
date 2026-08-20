import { defineStore } from "pinia";

// fct pour utiliser le store
export const useCartStore = defineStore('cart', {
  // state = objet avec les données
  state: () => ({
    cartProducts:[],
  }),
  // méthodes getters
  getters: {
    allCartProducts: (state) => {return state.cartProducts}
  },
  // méthodes setters
  actions: {
    addToCart(payload) {
      this.cartProducts.push(payload)
    },
    delFromCart(index) {
      this.cartProducts.splice(index, 1)
    },
  },
})