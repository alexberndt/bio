<template>
  <div class="container-fluid">
    <div class="container">
      <social-media/>
      <p>{{ msg }}</p>
      <p>{{ appVersion }}</p>
    </div>
  </div>
</template>

<script setup>
import SocialMedia from '@/components/SocialMedia.vue'

defineProps({
  msg: String,
  appVersion: String,
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
div {
  color: var(--footer-color-text);
  background-color: var(--footer-color-background);
}

p {
  margin-top: 10px;
  margin-bottom: 5px;
}

.container {
  padding: 15px;
}
</style>

<style>
.social-media {
  color: var(--footer-regular);
  background-color: transparent;
  text-decoration: none;
  padding: 5px;
}

.social-media:hover {
  color: var(--footer-highlight);
  background-color: transparent;
  text-decoration: underline;
}
</style>