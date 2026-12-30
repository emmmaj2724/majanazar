<script setup>
// Auto-load all images inside src/assets/images/Dalandan/
const modules = import.meta.glob('../assets/images/Dalandan/*.jpg', {
    eager: true,
    import: 'default',
})

const images = Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => modules[path])

const captions = [
    { title: 'Harvesting in the Orchard', caption: 'Harvesting dalandan fruits and placing them in a woven basket while walking along the orchard path.' },
    { title: 'Freshly Picked Fruits', caption: 'Proudly displaying freshly picked green dalandan fruits during harvest.' },
    { title: 'Sorting the Harvest', caption: 'Sorting and holding harvested fruits over the basket in the orchard.' },
    { title: 'Working Between Trees', caption: 'Walking between citrus trees to continue picking fruits in the field.' },
    { title: 'Picking from the Branches', caption: 'Carefully picking green dalandan fruits directly from the tree branches.' },
]

const photos = images.map((src, i) => ({
    src,
    title: captions[i]?.title || `Dalandan ${i + 1}`,
    caption: captions[i]?.caption || '',
}))
</script>

<template>
    <main class="page">
        <header class="page-header">
            <p class="eyebrow">Fruit / Vegetable Picking</p>
            <h1>Citrus / Dalandan</h1>
            <p class="subtitle">
                Picking work documentation showing harvesting, sorting, and handling
                of dalandan fruits in the orchard.
            </p>
        </header>

        <article v-for="(photo, i) in photos" :key="photo.src" class="row" :class="{ reverse: i % 2 === 1 }">
            <figure>
                <img :src="photo.src" :alt="photo.title" loading="lazy" />
            </figure>

            <div class="text">
                <span>{{ String(i + 1).padStart(2, '0') }}</span>
                <h2>{{ photo.title }}</h2>
                <p>{{ photo.caption }}</p>
            </div>
        </article>
    </main>
</template>

<style scoped>
.page {
    /* desktop side padding */
    padding: 48px 64px 80px;
    display: flex;
    flex-direction: column;
    gap: 72px;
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
    grid-template-columns: 1fr 1fr;
    gap: 52px;
    align-items: center;
}

.row .text {
    text-align: left;
}

.row.reverse figure {
    order: 2;
    grid-template-columns: .85fr 1.15fr;
}

.row.reverse .text {
    order: 1;
    text-align: right;
}

figure {
    margin: 0;
}

figure img {
    width: 100%;
    aspect-ratio: 3 / 3;
    object-fit: cover;
    border-radius: 18px;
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

.row.reverse .text p {
    margin-left: auto;
}

@media (max-width: 900px) {
    .page {
        padding: 36px 24px 64px;
    }
}

@media (max-width: 760px) {
    .page {
        gap: 48px;
        padding: 28px 0 56px;
        /* no extra side padding on mobile, container already has 24px */
    }

    .page-header {
        text-align: left;
        margin: 0;
    }

    .page-header h1 {
        font-size: 34px;
    }

    .row {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .row .text {
        order: initial;
        text-align: left;
    }

    .row.reverse figure,
    .row.reverse .text {
        order: initial;
        text-align: left;
    }

    .row.reverse .text p {
        margin-left: 0;
    }

    .text h2 {
        font-size: 26px;
    }
}
</style>