<template>
  <div class="hobby">
    <h1>Photos</h1>
    <hobby-card 
      name="Cycling"
      content="Photos from some cycling trips."
    />
  </div>
</template>

<script>
import HobbyCard from '@/components/HobbyCard.vue'

export default {
  name: 'Hobbies',
  components: {
    "hobby-card": HobbyCard
  }
}
</script>

<style scoped lang="scss">
h1 {
  text-align: center;
  padding: 20px;
}

.hobby {
  text-align: left;
}
</style>