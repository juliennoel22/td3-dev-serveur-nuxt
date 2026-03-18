<script setup>
import { useBeersStore } from '~/store/store'
import { storeToRefs } from 'pinia'

const beersStore = useBeersStore()
const { fetchBeers, toggleFavorite } = beersStore
const { favoriteBeers, isLoading, error } = storeToRefs(beersStore)

if (beersStore.beers.length === 0) {
  await fetchBeers()
}
</script>

<template>
  <div class="container">
    <header>
      <h1>Mes Bières Favorites</h1>
      <p v-if="favoriteBeers.length > 0">Retrouvez ici votre sélection personnelle</p>
      <p v-else>Vous n'avez pas encore de bières favorites.</p>
    </header>

    <div v-if="isLoading" class="loading-state">
      Chargement...
    </div>

    <div v-else-if="error" class="error-message">
      {{ error }}
    </div>

    <div v-else>
      <div v-if="favoriteBeers.length > 0" class="grid">
        <div v-for="beer in favoriteBeers" :key="beer.id" class="card">
          <div class="image-box">
            <button 
              class="fav-btn active" 
              @click="toggleFavorite(beer.id)"
              title="Retirer des favoris"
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
      
      <div v-else class="empty-state">
        <NuxtLink to="/beers" class="browse-btn">Parcourir les bières</NuxtLink>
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
  background: #fff5f5;
  border: 1px solid #fecaca;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s;
}

.fav-btn:hover {
  transform: scale(1.1);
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

.empty-state {
  text-align: center;
  padding: 100px 20px;
}

.browse-btn {
  background: #e67e22;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.2s;
}

.browse-btn:hover {
  background: #d35400;
}

@media (max-width: 500px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
