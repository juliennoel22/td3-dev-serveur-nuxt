<template>
  <div class="app-layout">
    <nav class="main-nav">
      <NuxtLink to="/beers">Bières</NuxtLink>
      <NuxtLink to="/favorites">Mes Favoris</NuxtLink>
    </nav>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  background-color: #f8fafc;
  color: #1e293b;
  font-family: system-ui, -apple-system, sans-serif;
}

.main-nav {
  background: white;
  padding: 15px;
  display: flex;
  justify-content: center;
  gap: 30px;
  border-bottom: 1px solid #eee;
  position: sticky;
  top: 0;
  z-index: 100;
}

.main-nav a {
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
  transition: color 0.2s;
}

.main-nav a:hover {
  color: #1e293b;
}

.main-nav a.router-link-active {
  color: #e67e22;
}
</style>
