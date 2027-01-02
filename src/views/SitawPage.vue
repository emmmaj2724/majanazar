<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const modules = import.meta.glob('../assets/images/Sitaw/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const images = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => modules[p])

const turoModules = import.meta.glob('../assets/images/Sitaw/SitawTuro/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const turo = Object.keys(turoModules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => turoModules[p])

const groups = [
    {
        number: '01', title: 'Sitaw na Haba — In the Field',
        description: 'Walking through rows of sitaw na haba plants supported by trellises, checking the vines for long pods ready for harvest.',
        photos: [{ src: images[0] }, { src: images[1] }],
    },
    {
        number: '02', title: 'Sitaw na Haba — Picking by Hand',
        description: 'Carefully harvesting long sitaw na haba pods by hand from the vines, picking from top to bottom without damaging the plants.',
        photos: [{ src: images[2] }, { src: images[3] }, { src: images[4] }, { src: images[5] }],
    },
    {
        number: '03', title: 'Sitaw na Haba — Freshly Picked',
        description: 'Showing freshly picked sitaw na haba, with long green pods harvested directly from the vines.',
        photos: [{ src: images[6] }, { src: images[7] }],
    },
    {
        number: '04', title: 'Sitaw na Turo — In the Field',
        description: 'Working in a wide open field of sitaw na turo, a bush-type string bean grown without trellises, under the morning sun.',
        photos: [{ src: turo[5] }, { src: turo[1] }, { src: turo[7] }, { src: turo[8] }],
    },
    {
        number: '05', title: 'Sitaw na Turo — Picking by Hand',
        description: 'Bending down to pick sitaw na turo pods by hand from the low bushy plants, moving row by row through the field.',
        photos: [{ src: turo[4] }, { src: turo[11] }, { src: turo[13] }, { src: turo[14] }],
    },
    {
        number: '06', title: 'Sitaw na Turo — Bundling the Harvest',
        description: 'Gathering and bundling the freshly picked sitaw na turo pods by hand, preparing the harvest after picking.',
        photos: [{ src: turo[10] }, { src: turo[2] }, { src: turo[3] }, { src: turo[12] }],
    },
]

// Lightbox
const allPhotos = groups.flatMap(g => g.photos.map(p => ({
    ...p,
    title: g.title,
    caption: g.description,
}))).filter(p => p.src)
const selected = ref(null)
const current = computed(() => selected.value === null ? null : allPhotos[selected.value])

function open(photo) {
    selected.value = allPhotos.findIndex(p => p.src === photo.src)
}
function close() { selected.value = null }
function next() { selected.value = (selected.value + 1) % allPhotos.length }
function prev() { selected.value = (selected.value - 1 + allPhotos.length) % allPhotos.length }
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
            <h1>Sitaw / String Beans</h1>
            <p class="subtitle">Harvesting sitaw by hand, from sitaw na haba grown on trellises to sitaw na turo grown
                in open fields.</p>
        </header>

        <template v-for="group in groups" :key="group.number">
            <div v-if="group.number === '01'" class="divider">
                <span></span>
                <p>Sitaw na Haba</p>
                <span></span>
            </div>

            <div v-if="group.number === '04'" class="divider">
                <span></span>
                <p>Sitaw na Turo</p>
                <span></span>
            </div>

            <section class="group">
                <div class="group-head">
                    <span>{{ group.number }}</span>
                    <h2>{{ group.title }}</h2>
                    <p>{{ group.description }}</p>
                </div>
                <div class="grid" :class="{
                    'grid-4': group.photos.length === 4,
                    'grid-3': group.photos.length === 3,
                    'grid-1': group.photos.length === 1
                }">
                    <figure v-for="photo in group.photos" :key="photo.src" @click="open(photo)">
                        <img :src="photo.src" alt="Sitaw picking" loading="lazy" />
                    </figure>
                </div>
            </section>
        </template>

        <!-- Lightbox -->
        <div v-if="current" class="lightbox" @click="close">
            <button class="close" @click="close">×</button>
            <button class="nav prev" @click.stop="prev">‹</button>
            <figure class="lightbox-figure" @click.stop>
                <img :src="current.src" :alt="current.title" />
                <figcaption><strong>{{ current.title }}</strong><span>{{ current.caption }}</span></figcaption>
            </figure>
            <button class="nav next" @click.stop="next">›</button>
            <p class="counter">{{ selected + 1 }} / {{ allPhotos.length }}</p>
        </div>
    </main>
</template>

<style scoped>
.page {
    padding: 64px 96px 96px;
    display: flex;
    flex-direction: column;
    gap: 80px;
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

.divider {
    display: flex;
    align-items: center;
    gap: 20px;
}

.divider span {
    flex: 1;
    height: 1px;
    background: #d1d5db;
}

.divider p {
    margin: 0;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #14532d;
    white-space: nowrap;
}

.group-head {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 32px;
}

.group-head>span {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #14532d;
    border-bottom: 2px solid #14532d;
    padding-bottom: 6px;
    margin-bottom: 16px;
}

.group-head h2 {
    font-family: Georgia, serif;
    font-size: 32px;
    font-weight: 500;
    margin: 0;
    color: #111827;
}

.group-head p {
    color: #6b7280;
    line-height: 1.65;
    margin: 12px 0 0;
}

.grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
}

figure {
    margin: 0;
    cursor: zoom-in;
    overflow: hidden;
    border-radius: 16px;
}

figure img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: center top;
    display: block;
}

.grid-4 {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
}

.grid-4 figure {
    border-radius: 12px;
}

.grid-4 figure img {
    aspect-ratio: 3 / 4;
}

.grid-3 {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.grid-3 figure {
    border-radius: 14px;
}

.grid-3 figure img {
    aspect-ratio: 3 / 4;
}

.grid-1 {
    grid-template-columns: 1fr;
}

.grid-1 figure img {
    aspect-ratio: 16 / 9;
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
    max-width: 680px;
    margin-left: auto;
    margin-right: auto;
}

.lightbox figcaption span {
    color: rgba(255, 255, 255, .75);
    font-size: 14px;
    line-height: 1.6;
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

    .grid-4 {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 760px) {
    .page {
        padding: 28px 0 56px;
        gap: 56px;
    }

    .grid {
        grid-template-columns: 1fr;
    }

    .grid-4,
    .grid-3 {
        grid-template-columns: repeat(2, 1fr);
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