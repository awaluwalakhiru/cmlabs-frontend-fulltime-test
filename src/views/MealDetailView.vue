<template>
  <div class="page-title-animate pb-5">
    <div class="mb-4">
      <button @click="router.back()" class="btn btn-outline-secondary rounded-pill px-4 shadow-sm glass-panel border-0">
        <i class="bi bi-arrow-left me-2"></i>Back
      </button>
    </div>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="error" class="alert alert-danger text-center glass-panel" role="alert">
      {{ error }}
    </div>

    <div v-else-if="meal" class="meal-detail-container">
      <div class="row g-5">
        <!-- Image and Info Column -->
        <div class="col-lg-5">
          <div class="position-sticky" style="top: 100px;">
            <div class="glass-panel p-3 text-center mb-4 overflow-hidden shadow-lg border-0 rounded-4 cursor-pointer enlarge-container" @click="showImageModal = true">
              <img :src="meal.strMealThumb" :alt="meal.strMeal" class="img-fluid rounded-3 shadow-sm w-100" style="object-fit: cover; max-height: 400px;">
              <div class="mt-2 text-muted small"><i class="bi bi-zoom-in me-1"></i> Click to enlarge</div>
            </div>
            
            <div class="d-flex flex-wrap gap-2 justify-content-center mb-4">
              <span class="badge bg-primary-custom px-3 py-2 fs-6 rounded-pill" v-if="meal.strCategory">
                <i class="bi bi-tag-fill me-1"></i> {{ meal.strCategory }}
              </span>
              <span class="badge bg-secondary px-3 py-2 fs-6 rounded-pill" v-if="meal.strArea">
                <i class="bi bi-globe me-1"></i> {{ meal.strArea }}
              </span>
            </div>

            <div v-if="meal.strTags" class="text-center mb-4">
              <span v-for="tag in meal.strTags.split(',')" :key="tag" class="badge bg-light text-dark border me-1 mb-1">#{{ tag }}</span>
            </div>
          </div>
        </div>

        <!-- Details Column -->
        <div class="col-lg-7">
          <h1 class="display-4 fw-bold text-dark mb-4">{{ meal.strMeal }}</h1>
          
          <!-- Instructions -->
          <div class="glass-panel p-4 mb-4 border-0 shadow-sm rounded-4">
            <h3 class="fw-bold mb-3 border-bottom pb-2"><i class="bi bi-card-text text-primary-custom me-2"></i>Instructions</h3>
            <div class="instructions-text">
              <p v-for="(paragraph, index) in formattedInstructions" :key="index" class="mb-3">
                {{ paragraph }}
              </p>
            </div>
          </div>

          <!-- Ingredients -->
          <div class="glass-panel p-4 mb-4 border-0 shadow-sm rounded-4">
            <h3 class="fw-bold mb-3 border-bottom pb-2"><i class="bi bi-basket text-primary-custom me-2"></i>Ingredients & Measurements</h3>
            <div class="row row-cols-1 row-cols-sm-2 g-3">
              <div class="col" v-for="(item, index) in ingredients" :key="index">
                <div class="d-flex align-items-center p-2 rounded-3 bg-light bg-opacity-50 h-100 border border-white">
                  <div class="ingredient-thumb bg-white rounded-circle p-1 shadow-sm me-3" style="width: 50px; height: 50px;">
                     <img :src="`https://www.themealdb.com/images/ingredients/${item.name}-Small.png`" class="img-fluid rounded-circle" :alt="item.name" @error="$event.target.src='https://via.placeholder.com/50x50?text=No+Img'">
                  </div>
                  <div>
                    <div class="fw-bold text-dark text-capitalize">{{ item.name }}</div>
                    <div class="text-muted small">{{ item.measure }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Youtube Video -->
          <div v-if="youtubeEmbedUrl" class="glass-panel p-4 border-0 shadow-sm rounded-4">
            <h3 class="fw-bold mb-3 border-bottom pb-2"><i class="bi bi-youtube text-danger me-2"></i>Video Tutorial</h3>
            <div class="ratio ratio-16x9 rounded-3 overflow-hidden shadow">
              <iframe :src="youtubeEmbedUrl" title="YouTube video player" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Full Image Modal -->
    <transition name="fade">
      <div v-if="showImageModal" class="modal-overlay" @click="showImageModal = false">
        <div class="modal-content animate-zoom" @click.stop>
          <button class="btn-close modal-close-btn shadow-none" @click="showImageModal = false"></button>
          <img :src="meal.strMealThumb" :alt="meal.strMeal" class="modal-image">
          <div class="text-white text-center mt-3 fs-5 fw-bold">{{ meal.strMeal }}</div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const router = useRouter()
const meal = ref(null)
const loading = ref(true)
const error = ref(null)
const showImageModal = ref(false)

const fetchMealDetail = async () => {
  try {
    loading.value = true
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${props.id}`)
    if (!response.ok) throw new Error('Failed to fetch data')
    const data = await response.json()
    if (data.meals && data.meals.length > 0) {
      meal.value = data.meals[0]
      document.title = `${meal.value.strMeal} | TheMealDB`
    } else {
      throw new Error('Meal not found')
    }
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const formattedInstructions = computed(() => {
  if (!meal.value || !meal.value.strInstructions) return []
  return meal.value.strInstructions
    .split('\n')
    .filter(line => line.trim().length > 0)
})

const ingredients = computed(() => {
  if (!meal.value) return []
  const result = []
  for (let i = 1; i <= 20; i++) {
    const name = meal.value[`strIngredient${i}`]
    const measure = meal.value[`strMeasure${i}`]
    
    if (name && name.trim() !== '') {
      result.push({
        name: name.trim(),
        measure: measure ? measure.trim() : ''
      })
    }
  }
  return result
})

const youtubeEmbedUrl = computed(() => {
  if (!meal.value || !meal.value.strYoutube) return null
  const url = meal.value.strYoutube
  // Convert https://www.youtube.com/watch?v=XXXX to https://www.youtube.com/embed/XXXX
  const videoIdMatch = url.match(/(?:v=)([^&]+)/)
  if (videoIdMatch && videoIdMatch[1]) {
    return `https://www.youtube.com/embed/${videoIdMatch[1]}`
  }
  return null
})

onMounted(() => {
  fetchMealDetail()
})
</script>

<style scoped>
.instructions-text {
  line-height: 1.8;
  font-size: 1.05rem;
  color: var(--text-main);
}

.cursor-pointer {
  cursor: pointer;
}

.enlarge-container {
  transition: all 0.3s ease;
}

.enlarge-container:hover {
  transform: scale(1.02);
}

/* Modal Styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.85);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-content {
  position: relative;
  background: transparent;
  border: none;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.modal-image {
  max-width: 100%;
  max-height: 80vh;
  border-radius: 16px;
  box-shadow: 0 0 50px rgba(0,0,0,0.5);
  object-fit: contain;
  border: 4px solid rgba(255,255,255,0.1);
}

.modal-close-btn {
  position: absolute;
  top: -40px;
  right: 0;
  background-color: white;
  opacity: 1;
  border-radius: 50%;
  padding: 10px;
  filter: invert(0);
}

.animate-zoom {
  animation: zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
