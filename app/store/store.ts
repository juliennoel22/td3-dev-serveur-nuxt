import { defineStore } from 'pinia'

interface Beer {
    id: number
    name: string
    price: string
    image: string
    rating: {
        average: number
        reviews: number
    }
}

export const useBeersStore = defineStore('beers', {
    state: () => {
        const favCookie = useCookie<number[]>('beers_favorites', { default: () => [] })
        return {
            beers: [] as Beer[],
            error: null as string | null,
            isLoading: false,
            favorites: favCookie.value || [],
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
        toggleFavorite(beerId: number) {
            const index = this.favorites.indexOf(beerId)
            if (index === -1) {
                this.favorites = [...this.favorites, beerId]
            } else {
                this.favorites = this.favorites.filter(id => id !== beerId)
            }
            const favCookie = useCookie<number[]>('beers_favorites')
            favCookie.value = this.favorites
        }
    },
    getters: {
        beersList: state => state.beers,
        favoriteBeers: (state): Beer[] => state.beers.filter(beer => state.favorites.includes(beer.id)),
        isFavorite: (state) => (beerId: number) => state.favorites.includes(beerId),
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
