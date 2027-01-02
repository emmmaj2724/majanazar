<script setup>
const groups = [
    {
        label: 'Fruit / Vegetable Picking',
        pages: [
            { title: 'Citrus / Dalandan', desc: 'Picking, sorting and packing dalandan', icon: '🍃', to: '/fruit-vege/dalandan' },
            { title: 'Chili / Siling Haba at Labuyo', desc: 'Picking green and red chili peppers by hand', icon: '🌶', to: '/fruit-vege/chili' },
            { title: 'Sitaw / String Beans', desc: 'Harvesting sitaw na haba and sitaw na turo by hand', icon: '🫛', to: '/fruit-vege/sitaw' },
            { title: 'Okra', desc: 'Picking, sorting and packing okra pods', icon: '🌿', to: '/fruit-vege/okra' },
        ],
    },
    {
        label: 'Livestock / Dairy Farming',
        pages: [
            { title: 'Dairy Farmer', desc: 'Buffalo feeding, milking support and pen care', icon: '🐃', to: '/dairy-farmer' },
        ],
    },
    {
        label: 'Credentials',
        pages: [
            { title: 'Certificates', desc: 'Employment and training certificates', icon: '🎓', to: '/certificates' },
        ],
    },
]
</script>

<template>
    <main class="page">
        <header class="page-header">
            <p class="eyebrow">Mary Jane Nazar</p>
            <h1>Work Documentation</h1>
            <p class="subtitle">Photo and video documentation of farm work experience in fruit and vegetable picking and
                dairy buffalo farming.</p>
        </header>

        <section v-for="group in groups" :key="group.label" class="group">
            <h2 class="group-label">{{ group.label }}</h2>
            <div class="grid">
                <RouterLink v-for="p in group.pages" :key="p.to" :to="p.to" class="card">
                    <div class="icon">{{ p.icon }}</div>
                    <h3>{{ p.title }}</h3>
                    <p>{{ p.desc }}</p>
                    <span class="view">View documentation →</span>
                </RouterLink>
            </div>
        </section>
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
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    padding: 32px 26px;
    text-decoration: none;
    color: inherit;
    transition: .2s;
    box-sizing: border-box;
}

.card:hover {
    transform: translateY(-4px);
    border-color: #14532d;
    box-shadow: 0 16px 32px rgba(0, 0, 0, .08);
}

.icon {
    font-size: 40px;
    line-height: 1;
}

.card h3 {
    margin: 18px 0 8px;
    font-family: Georgia, serif;
    font-size: 21px;
    font-weight: 500;
    color: #111827;
}

.card p {
    margin: 0;
    color: #6b7280;
    font-size: 14.5px;
    line-height: 1.6;
}

.view {
    display: inline-block;
    margin-top: 20px;
    font-size: 13px;
    font-weight: 600;
    color: #14532d;
}

@media (max-width: 900px) {
    .card {
        flex-basis: calc((100% - 20px) / 2);
    }
}

@media (max-width: 600px) {
    .page {
        padding: 40px 0 64px;
    }

    .page-header h1 {
        font-size: 34px;
    }

    .card {
        flex-basis: 100%;
    }
}
</style>