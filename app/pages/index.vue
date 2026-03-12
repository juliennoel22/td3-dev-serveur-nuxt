<script setup>
// Redirect home to beers list
definePageMeta({
  middleware: [
    function (to, from) {
      return navigateTo('/beers')
    },
  ],
})
</script>

<template>
  <div>
    <p>Redirecting...</p>
  </div>
</template>
