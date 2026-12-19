<template>
<div class="hobby container">
    <div class="card mb-3">
        <div class="row g-0">
            <div class="col-md-4" v-for="(photo, i) in photos" :key="photo.file">
                <img :src="photo.src" class="img-fluid rounded p-1" :alt="`${name} photo ${i + 1}`" loading="lazy">
            </div>
        </div>
    </div>
</div>
</template>

<script>
const PHOTOS = [
  'IMG_3878.jpg', 'IMG_3884.jpg', 'IMG_3888.jpg',
  'IMG_3917.jpg', 'IMG_3939.jpg', 'IMG_3966.jpg',
  'IMG_3869.jpg', 'IMG_3697.jpg', 'IMG_3747.jpg',
  'IMG_3789.jpg', 'IMG_3797.jpg', 'IMG_3687.jpg',
  'IMG_3495.jpg', 'IMG_3419.jpg', 'IMG_3438.jpg',
  'IMG_3501.jpg', 'IMG_3505.jpg', 'IMG_3549.jpg',
]

export default {
  name: 'HobbyCard',
  props: {
    name: String,
    content: String,
  },
  setup() {
    const photos = PHOTOS.map(file => ({
      file,
      src: require(`@/assets/images/photos/${file}`),
    }))
    return { photos }
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
// .card {
//     max-width: 800px;
// }
</style>
