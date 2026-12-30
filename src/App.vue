<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <header class="topbar">
    <div class="container bar-inner">
      <RouterLink to="/" class="brand">
        <span class="monogram">MN</span>
        <span class="brand-text">
          <strong>Mary Jane Nazar</strong>
          <small>Work Documentation</small>
        </span>
      </RouterLink>

      <nav>
        <RouterLink to="/">Dashboard</RouterLink>

        <div class="dropdown" @mouseenter="open = true" @mouseleave="open = false">
          <button type="button" @click="open = !open" :class="{ active: $route.path.startsWith('/fruit-vege') }">
            Fruit / Vegetable Picking
            <span class="chev">▾</span>
          </button>
          <div v-show="open" class="menu-wrap">
            <div class="menu">
              <RouterLink to="/fruit-vege/dalandan" @click="open = false">Dalandan</RouterLink>
              <RouterLink to="/fruit-vege/chili" @click="open = false">Chili</RouterLink>
              <RouterLink to="/fruit-vege/papaya" @click="open = false">Papaya</RouterLink>
              <RouterLink to="/fruit-vege/okra" @click="open = false">Okra</RouterLink>
            </div>
          </div>
        </div>

        <RouterLink to="/buffalo-training">Buffalo Training</RouterLink>
        <RouterLink to="/swine-training">Swine Training</RouterLink>
      </nav>
    </div>
  </header>

  <div class="container">
    <RouterView />
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, .92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e5e7eb;
}

.bar-inner {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: #111827;
  flex-shrink: 0;
}

.monogram {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #14532d;
  color: white;
  display: grid;
  place-items: center;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
  flex-shrink: 0;
}

.brand-text {
  text-align: left;
}

.brand strong {
  display: block;
  font-size: 19px;
  line-height: 1.15;
  margin-left: 0;
}

.brand small {
  display: block;
  font-size: 11px;
  color: #6b7280;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  margin-top: 3px;
  margin-left: 0;
}

nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

nav>a,
.dropdown>button {
  padding: 8px 13px;
  border-radius: 8px;
  color: #4b5563;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
}

nav>a:hover,
.dropdown>button:hover {
  background: #f3f4f6;
  color: #111827;
}

nav>a.router-link-exact-active,
.dropdown>button.active {
  background: #ecfdf5;
  color: #14532d;
  font-weight: 600;
}

.chev {
  font-size: 11px;
  margin-left: 2px;
}

.dropdown {
  position: relative;
}

.menu-wrap {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 8px;
  min-width: 220px;
}

.menu {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 6px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, .10);
  display: flex;
  flex-direction: column;
}

.menu a {
  padding: 10px 14px;
  border-radius: 8px;
  color: #374151;
  text-decoration: none;
  font-size: 14px;
}

.menu a:hover,
.menu a.router-link-exact-active {
  background: #f3f4f6;
  color: #111827;
}

@media (max-width: 900px) {
  .bar-inner {
    height: auto;
    flex-direction: column;
    align-items: stretch;
    padding-top: 14px;
    padding-bottom: 14px;
    gap: 12px;
  }

  nav {
    flex-wrap: wrap;
  }
}
</style>