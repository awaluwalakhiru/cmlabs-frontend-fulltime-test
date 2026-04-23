import { createRouter, createWebHashHistory } from 'vue-router'
import IngredientsView from '../views/IngredientsView.vue'
import IngredientDetailView from '../views/IngredientDetailView.vue'
import MealDetailView from '../views/MealDetailView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ingredients',
      component: IngredientsView,
      meta: { title: 'Ingredients | TheMealDB' }
    },
    {
      path: '/ingredient/:name',
      name: 'ingredient-detail',
      component: IngredientDetailView,
      props: true,
      meta: { title: 'Meals by Ingredient | TheMealDB' }
    },
    {
      path: '/meal/:id',
      name: 'meal-detail',
      component: MealDetailView,
      props: true,
      meta: { title: 'Meal Detail | TheMealDB' }
    }
  ]
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'TheMealDB'
})

export default router
