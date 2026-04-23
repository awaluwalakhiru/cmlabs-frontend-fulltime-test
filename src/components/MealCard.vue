<template>
  <div 
    class="card h-100 glass-panel hover-card border-0 cursor-pointer overflow-hidden" 
    :class="{ 'flex-row align-items-center p-2': viewMode === 'list' }"
    @click="$emit('click')"
  >
    <div class="position-relative transition-all" :class="[viewMode === 'list' ? 'list-view-meal-wrapper me-3 me-sm-4' : '']">
      <img 
        :src="meal.strMealThumb" 
        class="card-img-top meal-img" 
        :class="{ 'rounded': viewMode === 'list' }" 
        :alt="meal.strMeal" 
        loading="lazy"
      >
      <div class="meal-overlay d-flex align-items-center justify-content-center">
        <span class="btn btn-light btn-sm rounded-pill px-2 shadow" style="font-size: 0.7rem;"><i class="bi bi-eye"></i></span>
      </div>
    </div>
    <div class="card-body" :class="viewMode === 'list' ? 'text-start ps-0 py-1' : 'text-center'">
      <h5 class="card-title fw-bold mb-0 meal-name">{{ meal.strMeal }}</h5>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  meal: {
    type: Object,
    required: true
  },
  viewMode: {
    type: String,
    default: 'grid'
  }
})

defineEmits(['click'])
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.meal-img {
  height: 200px;
  width: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.list-view-meal-wrapper {
  width: 180px;
  flex-shrink: 0;
}

.list-view-meal-wrapper .meal-img {
  height: 120px !important;
}

@media (max-width: 768px) {
  .list-view-meal-wrapper {
    width: 140px;
  }
  .list-view-meal-wrapper .meal-img {
    height: 100px !important;
  }
}

@media (max-width: 576px) {
  .list-view-meal-wrapper {
    width: 100px;
  }
  .list-view-meal-wrapper .meal-img {
    height: 80px !important;
  }
  .meal-name {
    font-size: 1rem !important;
  }
}

.meal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.3);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card {
  border: 1px solid rgba(255, 255, 255, 0.4) !important;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.card:hover {
  border-color: var(--primary-color) !important;
  border-width: 2px !important;
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}

.card:hover .meal-img {
  transform: scale(1.05);
}

.card:hover .meal-overlay {
  opacity: 1;
}
</style>
