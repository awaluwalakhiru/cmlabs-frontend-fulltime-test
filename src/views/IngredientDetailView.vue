<template>
  <div class="page-title-animate pb-5">
    <div class="mb-4">
      <button @click="router.back()" class="btn btn-outline-secondary rounded-pill px-4 shadow-sm glass-panel border-0">
        <i class="bi bi-arrow-left me-2"></i>Back
      </button>
    </div>

    <div class="text-center mb-5 d-flex flex-column align-items-center">
      <div class="ingredient-header-img mb-3 bg-white rounded-circle shadow p-3">
        <img :src="`https://www.themealdb.com/images/ingredients/${name}.png`" class="img-fluid" :alt="name" @error="handleImgError" ref="imgRef">
      </div>
      <h1 class="display-5 fw-bold text-dark text-capitalize">Meals with {{ name }}</h1>
      <p class="lead text-muted">Discover delicious recipes using this ingredient.</p>
    </div>

    <div class="row justify-content-center mb-5">
      <div class="col-md-8 col-lg-7">
        <SearchBar v-model="searchQuery" placeholder="Search meals by name..." class="mb-0">
          <template #append>
            <div class="d-flex align-items-center border-start ps-2 pe-1 py-1 ms-2 gap-1">
              <button 
                @click="viewMode = 'grid'" 
                :class="['btn btn-sm rounded-pill px-3 border-0 transition-all', viewMode === 'grid' ? 'btn-primary-custom shadow-sm' : 'btn-light bg-transparent text-muted']"
                title="Grid View"
                style="height: 34px;"
              >
                <i class="bi bi-grid-3x3-gap-fill"></i>
              </button>
              <button 
                @click="viewMode = 'list'" 
                :class="['btn btn-sm rounded-pill px-3 border-0 transition-all', viewMode === 'list' ? 'btn-primary-custom shadow-sm' : 'btn-light bg-transparent text-muted']"
                title="List View"
                style="height: 34px;"
              >
                <i class="bi bi-list-task"></i>
              </button>
            </div>
          </template>
        </SearchBar>
      </div>
    </div>

    <div v-if="loading" :class="['row g-4', viewMode === 'grid' ? 'row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4' : 'row-cols-1']">
      <div class="col" v-for="n in 8" :key="n">
        <SkeletonCard :type="viewMode === 'list' ? 'meal-list' : 'meal'" />
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center glass-panel" role="alert">
      {{ error }}
    </div>

    <div v-else>
      <div v-if="filteredMeals.length === 0" class="text-center text-muted my-5">
        <i class="bi bi-search display-1 text-light mb-3"></i>
        <h3>No meals found</h3>
        <p v-if="searchQuery">Try adjusting your search query.</p>
        <p v-else>No meals available for this ingredient.</p>
      </div>
      
      <div :class="['row g-4', viewMode === 'grid' ? 'row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4' : 'row-cols-1']" v-else>
        <div class="col" v-for="meal in paginatedMeals" :key="meal.idMeal">
          <MealCard :meal="meal" :viewMode="viewMode" @click="goToMeal(meal.idMeal)" />
        </div>
      </div>
      
      <!-- Basic Pagination for better performance -->
      <div class="d-flex justify-content-center mt-5" v-if="totalPages > 1">
        <nav aria-label="Page navigation">
          <ul class="pagination pagination-lg">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <button class="page-link" @click="currentPage--" aria-label="Previous">
                <span aria-hidden="true">&laquo;</span>
              </button>
            </li>
            <li class="page-item disabled d-none d-md-block">
              <span class="page-link">Page {{ currentPage }} of {{ totalPages }}</span>
            </li>
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <button class="page-link" @click="currentPage++" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import SearchBar from '../components/SearchBar.vue'
import MealCard from '../components/MealCard.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  }
})

const router = useRouter()
const meals = ref([])
const loading = ref(true)
const error = ref(null)
const searchQuery = ref('')
const viewMode = ref('grid') // 'grid' or 'list'
const currentPage = ref(1)
const itemsPerPage = 8
const imgRef = ref(null)

const fetchMeals = async () => {
  try {
    loading.value = true
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${props.name}`)
    if (!response.ok) throw new Error('Failed to fetch data')
    const data = await response.json()
    meals.value = data.meals || []
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const filteredMeals = computed(() => {
  if (!searchQuery.value) return meals.value
  const query = searchQuery.value.toLowerCase()
  return meals.value.filter(item => 
    item.strMeal.toLowerCase().includes(query)
  )
})

const totalPages = computed(() => Math.ceil(filteredMeals.value.length / itemsPerPage))

const paginatedMeals = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredMeals.value.slice(start, end)
})

watch(searchQuery, () => {
  currentPage.value = 1 // Reset to first page on search
})

const goToMeal = (id) => {
  router.push({ name: 'meal-detail', params: { id } })
}

const handleImgError = () => {
  if (imgRef.value) {
    imgRef.value.src = 'https://via.placeholder.com/150x150?text=No+Image'
  }
}

onMounted(() => {
  fetchMeals()
})
</script>

<style scoped>
.pagination .page-link {
  color: var(--primary-color);
  border: 1px solid var(--glass-border);
  background-color: var(--card-bg);
}

.pagination .page-item.active .page-link {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.ingredient-header-img {
  width: 150px;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ingredient-header-img img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
