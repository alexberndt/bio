<template>
  <div class="profile container">
      <img :src="profile_picture_link" :alt="profile_picture_alt" id="profilepicture">
  </div>
</template>


<script setup>
const profile_picture_alt = "Alex"
const profile_picture_link = "https://github.com/alexberndt.png"
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

.profile {
    position: relative;
    top: -100px;
}
#profilepicture {
    width: 200px;
    height: 200px;
    object-fit:cover;
    border-radius: 50%;
    border: 8px solid rgb(255, 255, 255);
    z-index: 1000;
}
</style>
