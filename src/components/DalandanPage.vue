<script setup>
// Dummy pictures for now, replace with your own later
const photos = [
    { src: 'https://picsum.photos/seed/dalandan1/1200/450', caption: 'Harvesting dalandan fruits and placing them in a woven basket while walking along the orchard path.' },
    { src: 'https://picsum.photos/seed/dalandan2/600/450', caption: 'Proudly displaying freshly picked green dalandan fruits during harvest.' },
    { src: 'https://picsum.photos/seed/dalandan3/600/450', caption: 'Sorting and holding harvested fruits over the basket in the orchard.' },
    { src: 'https://picsum.photos/seed/dalandan4/600/450', caption: 'Walking between citrus trees to continue picking fruits in the field.' },
    { src: 'https://picsum.photos/seed/dalandan5/600/450', caption: 'Carefully picking green dalandan fruits directly from the tree branches.' },
]
</script>

<template>
    <div class="page">
        <header>
            <div class="logo">🍃</div>
            <div>
                <h1>CITRUS / DALANDAN</h1>
                <p>PICKING WORK DOCUMENTATION</p>
            </div>
        </header>

        <section class="info">
            <div><span>Name:</span><input placeholder="Enter name" /></div>
            <div><span>Date:</span><input type="date" /></div>
            <div><span>Position Applied:</span><input value="Farm Worker" /></div>
            <div><span>Location:</span><input value="Dalandan Orchard" /></div>
        </section>

        <figure class="hero">
            <img :src="photos[0].src" alt="" />
            <figcaption><b>1</b> {{ photos[0].caption }}</figcaption>
        </figure>

        <section class="grid">
            <figure v-for="(photo, i) in photos.slice(1)" :key="photo.src">
                <img :src="photo.src" alt="" />
                <figcaption><b>{{ i + 2 }}</b> {{ photo.caption }}</figcaption>
            </figure>
        </section>

        <footer>FARM WORK DOCUMENTATION • CITRUS HARVESTING ACTIVITY</footer>
    </div>
</template>

<style scoped>
.page {
    max-width: 900px;
    margin: 0 auto;
    background: white;
    padding: 36px 40px;
    font-family: sans-serif;
    color: #222;
    box-shadow: 0 4px 24px rgba(0, 0, 0, .08);
}

header {
    display: flex;
    align-items: center;
    gap: 16px;
    border-bottom: 3px solid #2e7d32;
    padding-bottom: 16px;
}

.logo {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #e8f5e9;
    display: grid;
    place-items: center;
    font-size: 32px;
}

h1 {
    margin: 0;
    font-family: Georgia, serif;
    color: #1b4d2e;
    letter-spacing: 1px;
}

header p {
    margin: 4px 0 0;
    letter-spacing: 4px;
    font-size: 12px;
    color: #555;
}

.info {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 28px;
    background: #f1f8e9;
    border: 1px solid #c8e6c9;
    border-radius: 8px;
    padding: 16px 20px;
    margin: 20px 0;
    font-size: 14px;
}

.info div {
    display: flex;
    gap: 8px;
    align-items: center;
}

.info span {
    font-weight: bold;
    color: #1b4d2e;
    white-space: nowrap;
}

.info input {
    flex: 1;
    border: none;
    border-bottom: 1px solid #a5d6a7;
    background: transparent;
    padding: 4px;
    font: inherit;
    outline: none;
}

figure {
    margin: 0;
}

figure img {
    width: 100%;
    display: block;
    object-fit: cover;
    border-radius: 4px;
}

.hero img {
    aspect-ratio: 1200 / 450;
}

.grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 20px;
}

.grid img {
    aspect-ratio: 4 / 3;
}

figcaption {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13px;
    line-height: 1.45;
    padding: 10px 2px 0;
}

figcaption b {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #2e7d32;
    color: white;
    display: grid;
    place-items: center;
    font-size: 12px;
}

footer {
    text-align: center;
    letter-spacing: 2px;
    font-size: 11px;
    color: #2e7d32;
    border-top: 1px solid #c8e6c9;
    margin-top: 28px;
    padding-top: 14px;
}

@media (max-width: 640px) {
    .page {
        padding: 20px;
    }

    .info,
    .grid {
        grid-template-columns: 1fr;
    }

    h1 {
        font-size: 22px;
    }
}
</style>