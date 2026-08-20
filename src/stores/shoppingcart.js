import { defineStore } from "pinia";

// fct pour utiliser le store
export const useCartStore = defineStore('cart', {
  // state = objet avec les données
  state: () => ({
    cartProducts:[
      {"id":12,"title":"Mesh Genova","description":"l","price":6,"photo":"https://i.ibb.co/qdHmbWJ/mesh-genova.jpg","created_at":"2026-08-20 12:16:25"},
      {"id": 11,"title": "Hip Hop Gold","description": "l","price": 87,"photo": "https://i.ibb.co/WvVw5W7/hiphop-gold.jpg","created_at": "2026-08-20 12:16:25"},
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