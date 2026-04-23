<template>
  <div class="search-bar mb-4">
    <div class="input-group glass-panel overflow-hidden">
      <span class="input-group-text bg-transparent border-0 text-muted" id="search-addon">
        <i class="bi bi-search"></i>
      </span>
      <input 
        type="text" 
        class="form-control border-0 bg-transparent shadow-none" 
        :placeholder="placeholder" 
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        aria-label="Search" 
        aria-describedby="search-addon"
      >
      <button v-if="modelValue" @click="$emit('update:modelValue', '')" class="btn btn-link text-muted border-0 text-decoration-none shadow-none" type="button">
        <i class="bi bi-x-circle-fill"></i>
      </button>
      <slot name="append"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Search...'
  }
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar .input-group {
  border-radius: 20px;
  transition: all 0.3s;
}

.search-bar .input-group:focus-within {
  box-shadow: 0 0 0 0.25rem rgba(255, 87, 34, 0.25);
  border-color: var(--primary-color);
}

.form-control:focus {
  background-color: transparent;
}
</style>
