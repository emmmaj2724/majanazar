<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const modules = import.meta.glob('../assets/images/Certificates/*.{jpg,jpeg,png,webp}', {
    eager: true, import: 'default',
})
const images = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => modules[p])

const groups = [
    {
        label: 'Employment Certificates',
        items: [
            { src: images[0], title: 'Dairy Farm Worker', date: 'January 09, 2023 – December 15, 2026', desc: 'Milking, calf rearing, mastitis detection and farm equipment operation.' },
            { src: images[1], title: 'Vegetable Picker', date: 'August 18, 2013 – November 17, 2014', desc: 'Picking, sorting and packing vegetables.' },
            { src: images[2], title: 'Fruit Picker', date: 'September 12, 2010 – February 05, 2012', desc: 'Picking, sorting and packing fruits.' },
        ],
    },
    {
        label: 'Training Certificates',
        items: [
            { src: images[3], title: 'Dairy Buffalo Production Training', date: 'October 24 – December 09, 2022', desc: 'Training in dairy buffalo production and care.' },
            { src: images[4], title: 'Swine Production Training', date: 'September 05 – October 21, 2022', desc: 'Training in swine production and care.' },
            { src: images[5], title: 'Vegetable Picking Training', date: 'June 23 – July 25, 2013', desc: 'Training in vegetable picking and handling.' },
            { src: images[6], title: 'Fruit Picking Training', date: 'July 11 – August 19, 2010', desc: 'Training in fruit picking and handling.' },
        ],
    },
]

const allItems = groups.flatMap(g => g.items).filter(i => i.src)
const selected = ref(null)
const current = computed(() => selected.value === null ? null : allItems[selected.value])
function open(item) { selected.value = allItems.indexOf(item) }
function close() { selected.value = null }
function next() { selected.value = (selected.value + 1) % allItems.length }
function prev() { selected.value = (selected.value - 1 + allItems.length) % allItems.length }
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
            <p class="eyebrow">Mary Jane Nazar</p>
            <h1>Certificates</h1>
            <p class="subtitle">Employment and training certificates in dairy farming, livestock production, and fruit
                and vegetable picking.</p>
        </header>

        <section v-for="group in groups" :key="group.label" class="group">
            <h2 class="group-label">{{ group.label }}</h2>
            <div class="grid">
                <article v-for="item in group.items" :key="item.title" class="card" @click="open(item)">
                    <figure><img :src="item.src" :alt="item.title" loading="lazy" /></figure>
                    <h3>{{ item.title }}</h3>
                    <p class="date">{{ item.date }}</p>
                    <p class="desc">{{ item.desc }}</p>
                </article>
            </div>
        </section>

        <div v-if="current" class="lightbox" @click="close">
            <button class="close" @click="close">×</button>
            <button class="nav prev" @click.stop="prev">‹</button>
            <figure class="lightbox-figure" @click.stop>
                <img :src="current.src" :alt="current.title" />
                <figcaption><strong>{{ current.title }}</strong><span>{{ current.date }}</span></figcaption>
            </figure>
            <button class="nav next" @click.stop="next">›</button>
            <p class="counter">{{ selected + 1 }} / {{ allItems.length }}</p>
        </div>
    </main>
</template>

<style scoped>
.page {
    padding: 64px 24px 96px;
    display: flex;
    flex-direction: column;
    gap: 56px;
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

.group-label {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #14532d;
    margin: 0 0 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
}

.grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

.card {
    flex: 0 1 calc((100% - 40px) / 3);
    box-sizing: border-box;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    padding: 16px;
    cursor: zoom-in;
    transition: .2s;
}

.card:hover {
    transform: translateY(-4px);
    border-color: #14532d;
    box-shadow: 0 16px 32px rgba(0, 0, 0, .08);
}

figure {
    margin: 0;
    overflow: hidden;
    border-radius: 10px;
    background: #f9fafb;
    border: 1px solid #f3f4f6;
}

figure img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    display: block;
}

.card h3 {
    margin: 16px 0 6px;
    font-family: Georgia, serif;
    font-size: 19px;
    font-weight: 500;
    color: #111827;
}

.date {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: #14532d;
}

.desc {
    margin: 8px 0 0;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.6;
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
    width: fit-content;
    max-width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: none;
    border: none;
    overflow: visible;
}

.lightbox-figure img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    border-radius: 12px;
    background: white;
}

.lightbox figcaption {
    color: white;
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: center;
    text-align: center;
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
    .card {
        flex: 0 1 calc((100% - 20px) / 2);
    }
}

@media (max-width: 600px) {
    .page {
        padding: 40px 0 64px;
    }

    .page-header h1 {
        font-size: 34px;
    }

    .grid {
        flex-direction: column;
        align-items: stretch;
    }

    .card {
        flex: none;
        width: 100%;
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