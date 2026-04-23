# CMLABS Frontend Fulltime Test - TheMealDB

This is a responsive, stylish frontend application built with Vue 3 (Vite) and Bootstrap 5, consuming the TheMealDB API.
The application allows users to explore ingredients, view meals by ingredient, and see detailed meal recipes.

## Features

- **Ingredients Page**: Explore all ingredients with a frontend search functionality.
- **Ingredient Detail Page**: View meals associated with a specific ingredient, with frontend search.
- **Meal Detail Page**: View complete meal details including instructions, ingredients list, and embedded YouTube video.
- **Stylish Design**: Uses a custom CSS glassmorphism effect, Bootstrap 5 UI components, and smooth hover animations.
- **Fully Responsive**: Optimized for Mobile, iPad, and Desktop screens.
- **Atomic Components**: Built using modular, reusable components (`SearchBar`, `IngredientCard`, `MealCard`, etc.).

## Tech Stack

- **Framework**: Vue 3 (Composition API & `<script setup>`)
- **Bundler**: Vite
- **Router**: Vue Router 4
- **CSS Framework**: Bootstrap 5
- **Icons**: Bootstrap Icons
- **HTTP Client**: Native `fetch` API

## Prerequisites

- Node.js (v16.0.0 or higher recommended)
- npm or yarn

## How to Run the Project Locally

1. **Clone the repository** (or navigate to the project directory):

   ```bash
   git clone <repository-url>
   cd cmlabs-frontend-fulltime-test
   ```

2. **Install dependencies**:
   Run the following command to install all required packages:

   ```bash
   npm install
   ```

3. **Run the development server**:
   Start the Vite development server:

   ```bash
   npm run dev
   ```

4. **View the application**:
   Open your browser and navigate to the URL provided in your terminal (usually `http://localhost:5173/`).

## How to Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be generated in the `dist` directory.

## Project Structure

```
src/
├── assets/
│   └── style.css          # Custom global styling (glassmorphism, animations)
├── components/
│   ├── IngredientCard.vue # Reusable card for ingredients
│   ├── LoadingSpinner.vue # Loading indicator
│   ├── MealCard.vue       # Reusable card for meals
│   ├── Navbar.vue         # Main navigation (in App.vue currently)
│   └── SearchBar.vue      # Reusable search input component
├── router/
│   └── index.js           # Vue Router configuration
├── views/
│   ├── IngredientDetailView.vue # Meals list by ingredient
│   ├── IngredientsView.vue      # List of all ingredients
│   └── MealDetailView.vue       # Specific meal detail (instructions, video)
├── App.vue                # Main layout wrapper
└── main.js                # Application entry point
```

## API Reference

This project uses [TheMealDB API](https://www.themealdb.com/api.php):

- List of Ingredients: `www.themealdb.com/api/json/v1/1/list.php?i=list`
- Filter by Ingredient: `www.themealdb.com/api/json/v1/1/filter.php?i={ingredient-name}`
- Detail Meal: `www.themealdb.com/api/json/v1/1/lookup.php?i={meal-id}`
