import { defineStore } from 'pinia'

export const useBeersStore = defineStore('beers', {
  state: () => {
    return {
      beers: [],
    }
  },
  actions: {
    async fetchBeers() {
      const { data }: any = await useFetch('https://api.sampleapis.com/beers/ale')
      this.beers = data.value
    },
  },
  getters: {
    beersList: state => state.beers,
  },
})


// // EXEMPLE
//
// export const useMoviesStore = defineStore('movies', {
//   state: () => {
//     return {
//       movies: [],
//     }
//   },
//   actions: {
//     async fetchMovies() {
//       // Note: YOUR_API_KEY should be replaced with a real key if needed
//       const { data }: any = await useFetch('https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY')
//       this.movies = data.value
//     },
//   },
//   getters: {
//     moviesList: state => state.movies,
//   },
// })
