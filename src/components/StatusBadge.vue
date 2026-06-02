<template>
  <span class="badge bg-primary">
    {{ status }}
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  status: 'confirmado' | 'pendente' | 'cancelado'
}>()

</script>