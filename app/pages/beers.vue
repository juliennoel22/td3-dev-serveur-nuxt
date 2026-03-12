<script setup>
import { useBeersStore } from '~/store/store'
import { storeToRefs } from 'pinia'

const beersStore = useBeersStore()
const { fetchBeers } = beersStore
const { beersList } = storeToRefs(beersStore)

await fetchBeers()
</script>

<template>
  <div class="container">
    <header>
      <h1>Notre Sélection de Bières</h1>
      <p>Découvrez notre catalogue complet</p>
    </header>

    <div class="grid">
      <div v-for="beer in beersList" :key="beer.id" class="card">
        <div class="image-box">
          <img :src="beer.image" :alt="beer.name" @error="(e) => (e.target.src = 'https://via.placeholder.com/150x200?text=No+Img')">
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

@media (max-width: 500px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
