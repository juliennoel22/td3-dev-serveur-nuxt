import { defineStore } from 'pinia'

export const useBeersStore = defineStore('beers', {
    state: () => {
        return {
            beers: [],
            error: null as string | null,
            isLoading: false,
        }
    },
    actions: {
        async fetchBeers() {
            this.isLoading = true
            const { data, error }: any = await useFetch('https://api.sampleapis.com/beers/ale')
            if (error.value) {
                this.error = "Impossible de charger les bières. Veuillez réessayer plus tard."
            } else {
                this.beers = data.value
                this.error = null
            }
            this.isLoading = false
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
