<template>
  <div id="app-wrapper">
    <!-- Enhanced Navbar -->
    <nav class="navbar navbar-expand-lg navbar-light glass-panel sticky-top mb-4 shadow-sm custom-navbar">
      <div class="container">
        <router-link class="navbar-brand d-flex align-items-center text-primary-custom brand-hover" to="/">
          <div class="brand-icon-wrapper me-2 bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <i class="bi bi-egg-fried fs-5"></i>
          </div>
          <span class="fw-bold fs-4">TheMealDB</span>
        </router-link>
        <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li v-for="item in menuItems" :key="item.path" class="nav-item mx-2">
              <router-link class="nav-link animated-nav-link fw-semibold" :to="item.path" active-class="active">
                {{ item.name }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="container page-container">
      <Breadcrumb />
      
      <router-view v-slot="{ Component }">
        <transition name="slide-scale" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import Breadcrumb from './components/Breadcrumb.vue'

const menuItems = [
  { name: 'Ingredients', path: '/' },
]
</script>

<style scoped>
/* Navbar Enhancements */
.custom-navbar {
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  background: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
}

.brand-icon-wrapper {
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.brand-hover:hover .brand-icon-wrapper {
  transform: rotate(180deg) scale(1.1);
}

.animated-nav-link {
  position: relative;
  transition: color 0.3s ease;
}

.animated-nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 50%;
  background-color: var(--primary-color);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.animated-nav-link:hover::after,
.animated-nav-link.active::after {
  width: 100%;
}

.animated-nav-link.active {
  color: var(--primary-color) !important;
}

.page-container {
  min-height: calc(100vh - 120px);
  position: relative;
}

/* Complex Transitions: Slide + Scale + Fade */
.slide-scale-enter-active,
.slide-scale-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.slide-scale-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}

.slide-scale-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.98);
}
</style>
