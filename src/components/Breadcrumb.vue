<template>
  <nav aria-label="breadcrumb" class="breadcrumb-container mb-4" v-if="breadcrumbs.length > 1">
    <ol class="breadcrumb glass-panel px-4 py-2 rounded-pill d-inline-flex shadow-sm mb-0">
      <li 
        v-for="(crumb, index) in breadcrumbs" 
        :key="index"
        class="breadcrumb-item d-flex align-items-center"
        :class="{ active: index === breadcrumbs.length - 1 }"
      >
        <router-link 
          v-if="index !== breadcrumbs.length - 1" 
          :to="crumb.to" 
          class="text-decoration-none text-primary-custom fw-semibold nav-link-hover"
        >
          <i v-if="index === 0" class="bi bi-house-door-fill me-1"></i>
          {{ crumb.name }}
        </router-link>
        <span v-else class="text-dark fw-semibold text-capitalize">
          {{ crumb.name }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const breadcrumbs = computed(() => {
  const crumbs = [{ name: 'Ingredients', to: '/' }]
  
  if (route.name === 'ingredient-detail') {
    crumbs.push({ name: route.params.name, to: '' })
  } else if (route.name === 'meal-detail') {
    // If we are on meal detail, we show a generic middle step if we don't have the ingredient,
    // or just 'Meal Details' directly after Ingredients to keep it simple.
    crumbs.push({ name: 'Meal Details', to: '' })
  }
  
  return crumbs
})
</script>

<style scoped>
.breadcrumb-container {
  animation: slideDownFade 0.5s ease-out;
}

.nav-link-hover {
  position: relative;
  transition: color 0.3s;
}

.nav-link-hover::after {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 2px;
  bottom: -2px;
  left: 0;
  background-color: var(--primary-color);
  transform-origin: bottom right;
  transition: transform 0.3s ease-out;
}

.nav-link-hover:hover::after {
  transform: scaleX(1);
  transform-origin: bottom left;
}

@keyframes slideDownFade {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Custom breadcrumb separator */
.breadcrumb-item + .breadcrumb-item::before {
  content: "›";
  font-size: 1.2rem;
  line-height: 1;
  vertical-align: middle;
  color: var(--text-muted);
}
</style>
