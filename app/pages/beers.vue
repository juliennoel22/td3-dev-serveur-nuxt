<script setup>
import { useBeersStore } from '~/store/store'
import { storeToRefs } from 'pinia'

const beersStore = useBeersStore()
const { fetchBeers, toggleFavorite } = beersStore
const { beersList, error, isLoading, favorites } = storeToRefs(beersStore)

const isBeerFavorite = (id) => favorites.value.includes(id)

const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 8

await fetchBeers()

const filteredBeers = computed(() => {
  if (!searchQuery.value) return beersList.value
  return beersList.value.filter(beer => 
    beer.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const totalPages = computed(() => Math.ceil(filteredBeers.value.length / itemsPerPage))

const paginatedBeers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredBeers.value.slice(start, end)
})

watch(searchQuery, () => {
  currentPage.value = 1
})
</script>

<template>
  <div class="container">
    <header>
      <h1>Notre Sélection de Bières</h1>
      <p>Découvrez notre catalogue complet</p>
    </header>

    <div class="controls" v-if="!error && !isLoading">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Rechercher une bière..." 
        class="search-input"
      />
    </div>

    <div v-if="isLoading" class="loading-state">
      Chargement des bières en cours...
    </div>

    <div v-else-if="error" class="error-message">
      {{ error }}
    </div>

    <div v-else>
      <div v-if="paginatedBeers.length > 0" class="grid">
        <div v-for="beer in paginatedBeers" :key="beer.id" class="card">
          <div class="image-box">
            <button 
              class="fav-btn" 
              :class="{ active: isBeerFavorite(beer.id) }"
              @click="toggleFavorite(beer.id)"
              title="Ajouter aux favoris"
            >
              ❤️
            </button>
            <img :src="beer.image" :alt="beer.name" />
          </div>
          <div class="content">
            <div class="price">{{ beer.price }}</div>
            <h2>{{ beer.name }}</h2>
            <div class="rating" v-if="beer.rating">
              <span>⭐ {{ beer.rating.average?.toFixed(1) || '0.0' }}</span>
              <span class="count">({{ beer.rating.reviews }} avis)</span>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="no-results">
        Aucune bière ne correspond à votre recherche.
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="pagination">
        <button 
          :disabled="currentPage === 1" 
          @click="currentPage--"
          class="page-btn"
        >
          Précédent
        </button>
        <span class="page-info">Page {{ currentPage }} sur {{ totalPages }}</span>
        <button 
          :disabled="currentPage === totalPages" 
          @click="currentPage++"
          class="page-btn"
        >
          Suivant
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #333;
}

header {
  text-align: center;
  margin-bottom: 40px;
}

h1 {
  font-size: 2rem;
  margin-bottom: 8px;
}

header p {
  color: #666;
}

.controls {
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: #e67e22;
  box-shadow: 0 0 0 3px rgba(230, 126, 34, 0.1);
}

.loading-state {
  text-align: center;
  padding: 3rem;
  color: #666;
  font-style: italic;
}

.error-message {
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid #fee2e2;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  margin: 2rem 0;
  font-weight: 500;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

.card {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.image-box {
  background: #f9f9f9;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
  position: relative;
}

.fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: white;
  border: 1px solid #eee;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s;
  filter: grayscale(1);
  opacity: 0.7;
}

.fav-btn:hover {
  transform: scale(1.1);
  opacity: 1;
}

.fav-btn.active {
  filter: grayscale(0);
  opacity: 1;
  border-color: #fecaca;
  background: #fff5f5;
}

.image-box img {
  max-height: 100%;
  max-width: 100%;
}

.content {
  padding: 15px;
  flex: 1;
}

.price {
  font-weight: bold;
  color: #e67e22;
  margin-bottom: 5px;
}

h2 {
  font-size: 1.1rem;
  margin: 0 0 10px 0;
}

.rating {
  font-size: 0.9rem;
  display: flex;
  gap: 8px;
  color: #555;
}

.count {
  color: #999;
}

.no-results {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 1.1rem;
}

.pagination {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.page-btn {
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn:hover:not(:disabled) {
  border-color: #e67e22;
  color: #e67e22;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-weight: 500;
  color: #666;
}

@media (max-width: 500px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
