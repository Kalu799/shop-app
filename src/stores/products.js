import { defineStore } from "pinia";

const urlApi = "http://localhost:3000/api/products"

// fct pour utiliser le store
export const useProductsStore = defineStore('products', {
  // state = objet avec les données
  state: () => ({
    products:[],
  }),
  // méthodes getters
  getters: {
    allProducts: (state) => {return state.products}
  },
  // méthodes setters
  actions: {
    async getApiProducts() {
      await fetch(urlApi)
      .then (res => res.json())
      .then((res) => {
        const tableau = Object.entries(res).map(([id, item]) => ({
          id,
          ...item,
        }))
        this.products = tableau
      })
      .catch (err => {console.log(err)})
    },
  },
})