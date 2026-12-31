<script setup>
const pages = [
    { title: 'Citrus / Dalandan', desc: 'Picking work documentation', icon: '🍃', to: '/fruit-vege/dalandan' },
    { title: 'Chili / Siling Haba ', desc: 'Picking work documentation', icon: '🌶️', to: '/fruit-vege/chili' },
    // add more pages here later
    // { title: 'Dairy Farm', desc: 'Milking documentation', icon: '🐄', to: '/dairy' },
]
</script>

<template>
    <main>
        <h1>Dashboard</h1>

        <div class="grid">
            <RouterLink v-for="p in pages" :key="p.to" :to="p.to" class="card">
                <div class="icon">{{ p.icon }}</div>
                <h2>{{ p.title }}</h2>
                <p>{{ p.desc }}</p>
            </RouterLink>
        </div>
    </main>
</template>

<style scoped>
main {
    /* max-width: 1000px; margin: 0 auto; */
    width: 100%;
    margin: 0;
    padding: 40px 24px;
}

h1 {
    text-align: center;
    color: #7d4a57;
    font-family: Georgia, serif;
    font-weight: normal;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin: 0;
}

.sub {
    text-align: center;
    color: #999;
    letter-spacing: 2px;
    font-size: 12px;
    text-transform: uppercase;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 18px;
    margin-top: 32px;
}

.card {
    background: white;
    border: 1px solid #efe0e2;
    border-radius: 16px;
    padding: 28px 22px;
    text-decoration: none;
    color: inherit;
    box-shadow: 0 4px 16px rgba(125, 74, 87, .08);
    transition: .2s;
}

.card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(125, 74, 87, .15);
}

.icon {
    font-size: 40px;
}

.card h2 {
    margin: 14px 0 6px;
    font-size: 18px;
    color: #5d4037;
}

.card p {
    margin: 0;
    color: #888;
    font-size: 14px;
}
</style>