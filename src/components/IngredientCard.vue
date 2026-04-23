<template>
  <div 
    class="card h-100 glass-panel hover-card border-0 cursor-pointer ingredient-card-themed" 
    :class="[typeClass, viewMode === 'list' ? 'flex-row align-items-center p-3 text-start' : 'text-center p-0']"
    @click="$emit('click')"
  >
    <div 
      class="card-body d-flex" 
      :class="[viewMode === 'list' ? 'flex-row align-items-center w-100' : 'flex-column justify-content-center align-items-center py-4']"
    >
      <div 
        class="ingredient-img-wrapper transition-all flex-shrink-0" 
        :class="[viewMode === 'list' ? 'list-view-img-wrapper me-3 me-sm-4' : 'mb-3']"
      >
        <img :src="`https://www.themealdb.com/images/ingredients/${ingredient.strIngredient}-Small.png`" 
             class="img-fluid rounded-circle shadow-sm" 
             :alt="ingredient.strIngredient"
             loading="lazy"
             @error="handleImageError"
             ref="imgRef"
        >
      </div>
      <div :class="{ 'flex-grow-1': viewMode === 'list' }">
        <h5 class="card-title fw-bold mb-1 ingredient-name">{{ ingredient.strIngredient }}</h5>
        <span v-if="ingredient.strType" class="badge type-label mb-2">{{ ingredient.strType }}</span>
        <p class="card-text text-muted small text-truncate-3 mb-0" v-if="ingredient.strDescription">
          {{ ingredient.strDescription }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  ingredient: {
    type: Object,
    required: true
  },
  viewMode: {
    type: String,
    default: 'grid'
  }
})

defineEmits(['click'])

const imgRef = ref(null);

const typeClass = computed(() => {
  if (!props.ingredient.strType) return 'type-other';
  // Standardize the type string for CSS class naming
  const type = props.ingredient.strType.toLowerCase();
  if (type.includes('meat') || type.includes('poultry')) return 'type-meat';
  if (type.includes('spice') || type.includes('herb')) return 'type-spice';
  if (type.includes('vegetable') || type.includes('fruit')) return 'type-veg';
  if (type.includes('seafood') || type.includes('fish')) return 'type-sea';
  return 'type-other';
})

const handleImageError = () => {
  if (imgRef.value) {
    imgRef.value.src = 'https://via.placeholder.com/100x100?text=No+Image';
  }
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.ingredient-img-wrapper {
  width: 100px;
  height: 100px;
  background-color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.list-view-img-wrapper {
  width: 120px;
  height: 120px;
}

@media (max-width: 768px) {
  .list-view-img-wrapper {
    width: 100px;
    height: 100px;
  }
}

@media (max-width: 576px) {
  .list-view-img-wrapper {
    width: 70px;
    height: 70px;
    padding: 5px;
  }
}

.ingredient-img-wrapper img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.ingredient-name {
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
}

.type-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  background: rgba(0,0,0,0.04);
  color: #777;
  border: 1px solid rgba(0,0,0,0.08);
}

/* Theme: Meat & Poultry */
.type-meat .ingredient-name {
  color: #8d021f; /* Meaty Red */
  font-weight: 800;
  letter-spacing: -0.5px;
}
.type-meat .type-label { background: #ffebee; color: #c62828; border-color: #ffcdd2; }

/* Theme: Spices & Herbs */
.type-spice .ingredient-name {
  color: #4e342e; /* Earthy Brown */
  font-family: 'Inter', sans-serif;
  font-style: italic;
}
.type-spice .type-label { background: #efebe9; color: #5d4037; border-color: #d7ccc8; }

/* Theme: Vegetables & Fruits */
.type-veg .ingredient-name {
  color: #2e7d32; /* Garden Green */
  font-weight: 600;
}
.type-veg .type-label { background: #e8f5e9; color: #2e7d32; border-color: #c8e6c9; }

/* Theme: Seafood */
.type-sea .ingredient-name {
  color: #0277bd; /* Deep Sea Blue */
}
.type-sea .type-label { background: #e1f5fe; color: #0277bd; border-color: #b3e5fc; }

.ingredient-card-themed {
  border: 1px solid rgba(255, 255, 255, 0.4) !important;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.ingredient-card-themed:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}

/* Theme Hover Colors */
.type-meat:hover { border-color: #8d021f !important; border-width: 2px !important; }
.type-spice:hover { border-color: #4e342e !important; border-width: 2px !important; }
.type-veg:hover { border-color: #2e7d32 !important; border-width: 2px !important; }
.type-sea:hover { border-color: #0277bd !important; border-width: 2px !important; }
.type-other:hover { border-color: var(--primary-color) !important; border-width: 2px !important; }

.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
