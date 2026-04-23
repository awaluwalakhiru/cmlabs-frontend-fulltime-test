<template>
  <div class="page-title-animate pb-5">
    <div class="text-center mb-5 mt-3">
      <h1 class="display-5 fw-bold text-dark">Explore Ingredients</h1>
      <p class="lead text-muted">Find your favorite ingredients and discover delicious meals.</p>
    </div>

    <div class="row justify-content-center mb-4">
      <div class="col-md-8 col-lg-7">
        <SearchBar v-model="searchQuery" placeholder="Search ingredients by name..." class="mb-0">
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

    <div v-if="loading" :class="['row g-4', viewMode === 'grid' ? 'row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5' : 'row-cols-1']">
      <div class="col" v-for="n in 10" :key="n">
        <SkeletonCard :type="viewMode === 'list' ? 'ingredient-list' : 'ingredient'" />
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center glass-panel" role="alert">
      {{ error }}
    </div>

    <div v-else>
      <div v-if="filteredIngredients.length === 0" class="text-center text-muted my-5">
        <i class="bi bi-search display-1 text-light mb-3"></i>
        <h3>No ingredients found</h3>
        <p>Try adjusting your search query.</p>
      </div>
      
      <div :class="['row g-4', viewMode === 'grid' ? 'row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5' : 'row-cols-1']" v-else>
        <div class="col" v-for="item in paginatedIngredients" :key="item.idIngredient">
          <IngredientCard :ingredient="item" :viewMode="viewMode" @click="goToDetail(item.strIngredient)" />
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
import IngredientCard from '../components/IngredientCard.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const router = useRouter()
const ingredients = ref([])
const loading = ref(true)
const error = ref(null)
const searchQuery = ref('')
const viewMode = ref('grid') // 'grid' or 'list'
const currentPage = ref(1)
const itemsPerPage = 10

const fetchIngredients = async () => {
  try {
    loading.value = true
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
    if (!response.ok) throw new Error('Failed to fetch data')
    const data = await response.json()
    ingredients.value = data.meals || []
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const filteredIngredients = computed(() => {
  if (!searchQuery.value) return ingredients.value
  const query = searchQuery.value.toLowerCase()
  return ingredients.value.filter(item => 
    item.strIngredient.toLowerCase().includes(query)
  )
})

const totalPages = computed(() => Math.ceil(filteredIngredients.value.length / itemsPerPage))

const paginatedIngredients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredIngredients.value.slice(start, end)
})

watch(searchQuery, () => {
  currentPage.value = 1 // Reset to first page on search
})

const goToDetail = (name) => {
  router.push({ name: 'ingredient-detail', params: { name } })
}

onMounted(() => {
  fetchIngredients()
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
</style>
