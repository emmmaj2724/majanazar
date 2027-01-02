<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const modules = import.meta.glob('../assets/images/Dalandan/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const images = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => modules[path])

const captions = [
    { title: 'Picking from the Branches', caption: 'Picking mature dalandan fruits by hand directly from the branches and placing them in the woven basket tied at the side.' },
    { title: 'Harvesting by Hand', caption: 'Harvesting each fruit by hand, carefully twisting it from the branch to avoid damaging the tree or the other fruits.' },
    { title: 'Moving Between Trees', caption: 'Moving between the citrus trees in the orchard to continue picking, carrying the harvested fruits to the basket.' },
    { title: 'Collecting the Harvest', caption: 'Carrying the woven basket while working, collecting the picked dalandan fruits while moving from one tree to the next.' },
    { title: 'Selecting Ripe Fruits', caption: 'Checking the fruits on the higher branches and picking only those ready for harvest, leaving the unripe ones on the tree.' },
]

const photos = images.map((src, i) => ({
    src,
    title: captions[i]?.title || `Dalandan ${i + 1}`,
    caption: captions[i]?.caption || '',
}))

// Lightbox
const selected = ref(null)
const current = computed(() => selected.value === null ? null : photos[selected.value])
function open(i) { selected.value = i }
function close() { selected.value = null }
function next() { selected.value = (selected.value + 1) % photos.length }
function prev() { selected.value = (selected.value - 1 + photos.length) % photos.length }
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
            <p class="eyebrow">Fruit / Vegetable Picking</p>
            <h1>Citrus / Dalandan</h1>
            <p class="subtitle">Harvesting dalandan fruits in the orchard, from selecting ripe fruits on the
                branches to collecting them in a woven basket.</p>
        </header>

        <article v-for="(photo, i) in photos" :key="photo.src" class="row" :class="{ reverse: i % 2 === 1 }">
            <figure @click="open(i)">
                <img :src="photo.src" :alt="photo.title" loading="lazy" />
            </figure>
            <div class="text">
                <span>{{ String(i + 1).padStart(2, '0') }}</span>
                <h2>{{ photo.title }}</h2>
                <p>{{ photo.caption }}</p>
            </div>
        </article>

        <div v-if="current" class="lightbox" @click="close">
            <button class="close" @click="close">×</button>
            <button class="nav prev" @click.stop="prev">‹</button>
            <figure class="lightbox-figure" @click.stop>
                <img :src="current.src" :alt="current.title" />
                <figcaption><strong>{{ current.title }}</strong><span>{{ current.caption }}</span></figcaption>
            </figure>
            <button class="nav next" @click.stop="next">›</button>
            <p class="counter">{{ selected + 1 }} / {{ photos.length }}</p>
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
    line-height: 1.1;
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
    cursor: zoom-in;
    overflow: hidden;
    border-radius: 18px;
}

figure img {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    display: block;
}

.text span {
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
    line-height: 1.15;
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

/* Lightbox */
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
    overflow: visible;
    text-align: center;
}

.lightbox-figure img {
    max-width: 100%;
    max-height: 80vh;
    width: auto;
    aspect-ratio: auto;
    object-fit: contain;
    border-radius: 12px;
    margin: 0 auto;
}

.lightbox figcaption {
    color: white;
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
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
}

.lightbox button:hover {
    background: rgba(255, 255, 255, .25);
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

    .page-header {
        text-align: left;
        margin: 0;
    }

    .page-header h1 {
        font-size: 34px;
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

    .text h2 {
        font-size: 26px;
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