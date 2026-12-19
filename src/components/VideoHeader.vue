<template>
    <video-background 
        :src="videoSrc"
        :poster="posterSrc"
        style="max-height: 300px; height: 100vh;"
        overlay="linear-gradient(90deg,#00000050,#00000050)"
        id="video" 
        class="container">
        <h1 id="heading">{{ msg }}</h1>
    </video-background>
</template>

<script setup>
import VideoBackground from 'vue-responsive-video-background-player'
import videoSrc from '@/assets/beach_red.mp4'
import posterSrc from '@/assets/static.jpg'

defineProps({
  msg: String,
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.container {
    max-width: 100%;
    padding: 0px;
}

#heading {
    color: rgb(223, 223, 223);
    padding-top: 110px;
}

#profilepicture {
    width: 200px;
    height: 200px;
    top: 30px;
    object-fit:cover;
    border-radius: 50%;
    border: 8px solid rgb(214, 214, 214);
}
</style>
