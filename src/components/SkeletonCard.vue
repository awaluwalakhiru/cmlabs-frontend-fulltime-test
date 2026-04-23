<template>
  <div class="card h-100 glass-panel border-0 skeleton-card">
    <div v-if="type === 'meal'" class="skeleton-img w-100" style="height: 200px;"></div>
    
    <div v-if="type === 'ingredient'" class="card-body d-flex flex-column justify-content-center align-items-center py-4">
      <div class="skeleton-img rounded-circle mb-3" style="width: 100px; height: 100px;"></div>
      <div class="skeleton-text w-75 mb-2" style="height: 24px;"></div>
      <div class="skeleton-text w-100 mb-1" style="height: 14px;"></div>
      <div class="skeleton-text w-50" style="height: 14px;"></div>
    </div>

    <div v-if="type === 'ingredient-list'" class="card-body d-flex flex-row align-items-center p-3">
      <div class="skeleton-img rounded-circle me-4" style="width: 80px; height: 80px; flex-shrink: 0;"></div>
      <div class="flex-grow-1">
        <div class="skeleton-text w-50 mb-2" style="height: 24px;"></div>
        <div class="skeleton-text w-100 mb-1" style="height: 14px;"></div>
        <div class="skeleton-text w-75" style="height: 14px;"></div>
      </div>
    </div>
    
    <div v-if="type === 'meal-list'" class="card-body d-flex flex-row align-items-center p-3">
      <div class="skeleton-img rounded me-4" style="width: 120px; height: 80px; flex-shrink: 0;"></div>
      <div class="flex-grow-1">
        <div class="skeleton-text w-75" style="height: 24px;"></div>
      </div>
    </div>
    
    <div v-if="type === 'meal'" class="card-body text-center d-flex flex-column justify-content-center align-items-center">
      <div class="skeleton-text w-75" style="height: 24px;"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'ingredient' // 'ingredient' or 'meal'
  }
})
</script>

<style scoped>
.skeleton-card {
  overflow: hidden;
}

.skeleton-img, .skeleton-text {
  background: #e2e5e7;
  border-radius: 4px;
  position: relative;
  overflow: hidden;
}

.skeleton-img::after, .skeleton-text::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  transform: translateX(-100%);
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    rgba(255, 255, 255, 0.4) 20%,
    rgba(255, 255, 255, 0.6) 60%,
    rgba(255, 255, 255, 0)
  );
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
