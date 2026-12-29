<script setup>
import { ref, computed } from 'vue'

// Auto-read all images in the folder
const imageModules = import.meta.glob('./assets/images/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default'
})

// Auto-read all videos in the folder
const videoModules = import.meta.glob('./assets/videos/*.{mp4,webm}', {
  eager: true,
  import: 'default'
})

function cleanName(path) {
  return path
    .split('/').pop()              // get filename only
    .replace(/\.[^/.]+$/, '')      // remove extension
    .replace(/[-_]/g, ' ')         // beach-day_01 -> beach day 01
    .replace(/\b\w/g, c => c.toUpperCase()) // capitalize
}

const images = Object.entries(imageModules).map(([path, src]) => ({
  type: 'image',
  name: cleanName(path),
  src
}))

const videos = Object.entries(videoModules).map(([path, src]) => ({
  type: 'video',
  name: cleanName(path),
  src
}))

const items = [...images, ...videos]
const selected = ref(null)
const filter = ref('all')

const filtered = computed(() =>
  filter.value === 'all' ? items : items.filter(i => i.type === filter.value)
)
</script>

<template>
  <main>
    <h1>Mary Jane Nazar</h1>

    <div class="filters">
      <button @click="filter = 'all'" :class="{ active: filter === 'all' }">All</button>
      <button @click="filter = 'image'" :class="{ active: filter === 'image' }">Images</button>
      <button @click="filter = 'video'" :class="{ active: filter === 'video' }">Videos</button>
    </div>

    <p v-if="filtered.length === 0">No files found. Add files to src/assets/images or src/assets/videos</p>

    <div class="grid">
      <div v-for="item in filtered" :key="item.src" class="card" @click="selected = item">
        <img v-if="item.type === 'image'" :src="item.src" :alt="item.name" loading="lazy" />
        <video v-else :src="item.src + '#t=2'" muted preload="metadata" />
        <span>{{ item.name }}</span>
      </div>
    </div>

    <!-- Fullscreen viewer -->
    <div v-if="selected" class="viewer" @click="selected = null">
      <img v-if="selected.type === 'image'" :src="selected.src" />
      <video v-else :src="selected.src" controls autoplay @click.stop />
      <button class="close">✕</button>
    </div>
  </main>
</template>
<style scoped>
main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px;
  font-family: Georgia, serif;
  min-height: 100vh;
  background: #f7ecec;
}
h1 {
  color: #7d4a57;
  text-align: center;
  font-weight: normal;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-size: 26px;
  margin: 0;
}
.filters {
  display: flex;
  gap: 8px;
  margin: 22px 0 26px;
  justify-content: center;
  flex-wrap: wrap;
  font-family: sans-serif;
}
.filters button {
  padding: 8px 20px;
  border-radius: 999px;
  border: 1px solid #d8b4bc;
  background: transparent;
  color: #7d4a57;
  cursor: pointer;
  transition: .2s;
}
.filters button:hover {
  background: #efe0e2;
}
.filters button.active {
  background: #c48b9a;
  color: white;
  border-color: #c48b9a;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
}
.card {
  cursor: pointer;
  background: #fffafa;
  padding: 10px 10px 6px;
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(125,74,87,.10);
  transition: .2s;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(125,74,87,.16);
}
.card img, .card video {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 4px;
  background: #e8d5d8;
  display: block;
  filter: saturate(.92);
}
.card span {
  display: block;
  text-align: center;
  padding: 10px 4px 6px;
  font-size: 13px;
  letter-spacing: .5px;
  color: #5d4037;
}
.viewer {
  position: fixed;
  inset: 0;
  background: rgba(46,32,36,.94);
  display: grid;
  place-items: center;
  z-index: 10;
  padding: 20px;
}
.viewer img, .viewer video {
  max-width: 100%;
  max-height: 90vh;
  border-radius: 6px;
}
.close {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 18px;
  background: #c48b9a;
  border: none;
  color: white;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  cursor: pointer;
}
</style>