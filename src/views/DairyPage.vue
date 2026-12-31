<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const modules = import.meta.glob('../assets/videos/Dairy/*.{mp4,webm}', {
    eager: true, import: 'default',
})
const videos = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => modules[p])

const captions = [
    { title: 'Calf Bottle Feeding', caption: 'Feeding a calf using a milk bottle during evening farm work, ensuring the calf receives proper milk nutrition for growth and health.' },
    { title: 'Feed Mixing and Preparation', caption: 'Manually mixing forage and feed ingredients using a shovel to prepare a balanced ration for buffaloes during feeding time..' },
    { title: 'Feed Distribution', caption: 'Manually distributing prepared feed along the feeding trough to ensure all buffaloes in the barn receive their daily ration.' },
    { title: 'Pushing Feed to the Trough', caption: 'Sweeping scattered feed back toward the trough so buffaloes can reach and eat it, while keeping the feeding alley clean.' },
    { title: 'Assisting in Feed Distribution', caption: 'Assisting the team in passing buckets of feed for easier and faster distribution to the buffaloes during simultaneous early morning milking and feeding.' },
    { title: 'Guiding Buffalo to the Milking Area', caption: 'Guiding a buffalo by rope from the pen to the milking area, carefully leading the animal along the alley and positioning it in the stall for milking.' },
    { title: 'Compacting Soya Feed', caption: 'Compacting soya inside a drum by stepping on it to pack it tightly, helping remove air pockets before storage as buffalo feed.' },
    { title: 'Pen Cleaning and Animal Handling', caption: 'Handling buffaloes inside the pen while cleaning the floor area, ensuring the animals are moved safely during daily barn cleaning.' },
    { title: 'Pen Cleaning and Animal Handling', caption: 'Handling buffaloes inside the pen while cleaning the floor area, ensuring the animals are moved safely during daily barn cleaning.' },
    { title: 'Additional Farm Work', thumb: 9, caption: 'Helping carry and load heavy sacks as a team, assisting with general farm work beyond daily dairy and buffalo care duties.' },
]

const items = videos.map((src, i) => ({
    src,
    title: captions[i]?.title || `Dairy ${i + 1}`,
    caption: captions[i]?.caption || '',
    thumb: captions[i]?.thumb ?? 1,
}))

const selected = ref(null)
const current = computed(() => selected.value === null ? null : items[selected.value])
function open(i) { selected.value = i }
function close() { selected.value = null }
function next() { selected.value = (selected.value + 1) % items.length }
function prev() { selected.value = (selected.value - 1 + items.length) % items.length }
function onKey(e) {
    if (selected.value === null) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
    <main class="page">
        <header class="page-header">
            <p class="eyebrow">Livestock / Dairy Farming</p>
            <h1>Dairy Farm</h1>
            <p class="subtitle">Milking and cattle care work documentation, captured through video.</p>
        </header>

        <article v-for="(item, i) in items" :key="item.src" class="row" :class="{ reverse: i % 2 === 1 }">
            <figure @click="open(i)">
                <video :src="item.src + '#t=' + item.thumb" preload="metadata" muted playsinline></video>
                <span class="play">▶</span>
            </figure>
            <div class="text">
                <span>{{ String(i + 1).padStart(2, '0') }}</span>
                <h2>{{ item.title }}</h2>
                <p>{{ item.caption }}</p>
            </div>
        </article>

        <div v-if="current" class="lightbox" @click="close">
            <button class="close" @click="close">×</button>
            <button class="nav prev" @click.stop="prev">‹</button>
            <figure class="lightbox-figure" @click.stop>
                <video :src="current.src" controls autoplay playsinline></video>
                <figcaption><strong>{{ current.title }}</strong><span>{{ current.caption }}</span></figcaption>
            </figure>
            <button class="nav next" @click.stop="next">›</button>
            <p class="counter">{{ selected + 1 }} / {{ items.length }}</p>
        </div>
    </main>
</template>

<style scoped>
.page {
    padding: 64px 96px 96px;
    display: flex;
    flex-direction: column;
    gap: 96px;
}

.page-header {
    text-align: center;
    max-width: 680px;
    margin: 0 auto;
}

.eyebrow {
    margin: 0 0 14px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #14532d;
}

.page-header h1 {
    margin: 0;
    font-family: Georgia, serif;
    font-size: 44px;
    font-weight: 500;
    color: #111827;
}

.subtitle {
    margin: 16px 0 0;
    color: #6b7280;
    font-size: 16px;
    line-height: 1.65;
}

.row {
    display: grid;
    grid-template-columns: 1.15fr .85fr;
    gap: 64px;
    align-items: center;
}

.row.reverse {
    grid-template-columns: .85fr 1.15fr;
}

.row.reverse figure {
    order: 2;
}

.row.reverse .text {
    order: 1;
}

.text {
    text-align: left;
}

figure {
    margin: 0;
    position: relative;
    cursor: pointer;
    overflow: hidden;
    border-radius: 18px;
    background: #111827;
}

figure video {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    display: block;
}

.play {
    position: absolute;
    inset: 0;
    margin: auto;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: rgba(0, 0, 0, .55);
    color: white;
    display: grid;
    place-items: center;
    font-size: 22px;
    padding-left: 4px;
    transition: .2s;
}

figure:hover .play {
    background: #14532d;
    transform: scale(1.08);
}

.text>span {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #14532d;
    border-bottom: 2px solid #14532d;
    padding-bottom: 6px;
    margin-bottom: 18px;
}

.text h2 {
    font-family: Georgia, serif;
    font-size: 32px;
    font-weight: 500;
    margin: 0;
    color: #111827;
}

.text p {
    color: #6b7280;
    font-size: 16px;
    line-height: 1.7;
    margin: 16px 0 0;
    max-width: 460px;
}

.lightbox {
    position: fixed;
    inset: 0;
    z-index: 100;
    background: rgba(0, 0, 0, .92);
    display: grid;
    place-items: center;
    padding: 40px 80px;
}
.lightbox-figure {
    cursor: default;
    background: none;
    overflow: visible;
    text-align: center;
    width: fit-content;
    max-width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.lightbox-figure video {
    display: block;
    margin: 0 auto;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 80vh;
    aspect-ratio: auto;
    border-radius: 12px;
    background: black;
}

.lightbox figcaption {
    color: white;
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: center;
    text-align: center;
    max-width: 640px;
}

.lightbox figcaption span {
    color: rgba(255, 255, 255, .75);
    font-size: 14px;
}

.lightbox button {
    position: absolute;
    background: rgba(255, 255, 255, .12);
    color: white;
    border: none;
    cursor: pointer;
    display: grid;
    place-items: center;
    z-index: 2;
}

.close {
    top: 20px;
    right: 24px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    font-size: 28px;
}

.nav {
    top: 50%;
    transform: translateY(-50%);
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 32px;
}

.prev {
    left: 20px;
}

.next {
    right: 20px;
}

.counter {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    color: rgba(255, 255, 255, .8);
    font-size: 13px;
    letter-spacing: 2px;
    margin: 0;
}

@media (max-width: 900px) {
    .page {
        padding: 40px 32px 72px;
    }
}

@media (max-width: 760px) {
    .page {
        gap: 48px;
        padding: 28px 0 56px;
    }

    .row,
    .row.reverse {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .row.reverse figure,
    .row.reverse .text {
        order: initial;
    }

    .lightbox {
        padding: 24px 12px;
    }

    .prev {
        left: 8px;
    }

    .next {
        right: 8px;
    }
}
</style>