<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const modules = import.meta.glob('../assets/images/Chili/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const images = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => modules[p])

const labuyoModules = import.meta.glob('../assets/images/Chili/ChiliLabuyo/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const labuyo = Object.keys(labuyoModules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => labuyoModules[p])

const groups = [
    {
        number: '01', title: 'In the Field',
        description: 'Entering the chili field with harvesting buckets and walking through rows of chili plants to begin the day’s picking work.',
        photos: [{ src: images[0] }, { src: images[1] }],
    },
    {
        number: '02', title: 'Picking by Hand',
        description: 'Carefully harvesting green chili peppers by hand, selecting mature fruits and placing them into buckets without damaging the plants.',
        photos: [{ src: images[2] }, { src: images[3] }, { src: images[4] }, { src: images[5] }],
    },
    {
        number: '03', title: 'Harvest Collected',
        description: 'Gathering the picked chili peppers into buckets, showing the volume of harvest collected from the field.',
        photos: [{ src: images[6] }, { src: images[7] }, { src: images[8] }],
    },
    {
        number: '04', title: 'Siling Labuyo — In the Field',
        description: 'Working among rows of siling labuyo plants, carrying a woven basket for collecting the small red chili peppers.',
        photos: [{ src: labuyo[0] }, { src: labuyo[1] }],
    },
    {
        number: '05', title: 'Siling Labuyo — Picking by Hand',
        description: 'Picking ripe red siling labuyo peppers by hand, carefully selecting mature fruits from the plants one by one.',
        photos: [{ src: labuyo[2] }, { src: labuyo[3] }, { src: labuyo[4] }, { src: labuyo[5] }],
    },
    {
        number: '06', title: 'Siling Labuyo — Harvest Collected',
        description: 'Holding the freshly picked siling labuyo peppers, with the woven basket ready for collecting the harvest.',
        photos: [{ src: labuyo[6] }, { src: labuyo[7] }, { src: labuyo[8] }, { src: labuyo[9] }],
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
            <h1>Chili / Siling Haba &amp; Labuyo</h1>
            <p class="subtitle">Harvesting chili peppers by hand, from green siling haba to ripe red siling labuyo,
                working in the field and collecting the harvest.</p>
        </header>

        <section v-for="group in groups" :key="group.number" class="group">
            <div class="group-head">
                <span>{{ group.number }}</span>
                <h2>{{ group.title }}</h2>
                <p>{{ group.description }}</p>
            </div>

            <div class="grid" :class="{
                'grid-4': group.photos.length === 4,
                'grid-6': group.photos.length === 6,
                'grid-3': group.photos.length === 3,
                'grid-1': group.photos.length === 1
            }">
                <figure v-for="photo in group.photos" :key="photo.src" @click="open(photo)">
                    <img :src="photo.src" alt="Chili picking" loading="lazy" />
                </figure>
            </div>
        </section>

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
    border-radius: 16px;
    display: block;
}

.grid-4 {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
}

.grid-4 figure,
.grid-4 figure img {
    border-radius: 12px;
}

.grid-4 figure img {
    aspect-ratio: 3 / 4;
}

.grid-6,
.grid-3 {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.grid-6 figure,
.grid-3 figure,
.grid-6 figure img,
.grid-3 figure img {
    border-radius: 14px;
}

.grid-6 figure img,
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
    .grid-6,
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