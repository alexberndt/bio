<template>
  <div class="hobby">
    <h1>Photos</h1>
    <hobby-card 
      name="Cycling"
      content="Photos from some cycling trips."
    />
  </div>
</template>

<script setup>
import HobbyCard from '@/components/HobbyCard.vue'
</script>

<style scoped>
h1 {
  text-align: center;
  padding: 20px;
}

.hobby {
  text-align: left;
}
</style>