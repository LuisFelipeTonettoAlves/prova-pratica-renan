<template>
  <div class="card shadow-sm h-100">
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title mb-0">
          {{ agendamento.clienteNome }} - {{ agendamento.servico }}
        </h5>
        <StatusBadge :status="agendamento.status" />
      </div>

   
      <p class="card-text text-muted flex-grow-1">
        {{ agendamento.barbeiro }}
      </p>


      <p class="card-text">
        <small class="text-muted">
          {{ agendamento.data }} - {{ agendamento.hora }}
        </small>
      </p>


      <RouterLink
        :to="`/agendamento/${props.agendamento.id}`"
        class="btn btn-outline-dark btn-sm mt-auto"
      >
        Ver detalhes
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type Agendamento from "../interfaces/Agendamento";
import { useRouter } from "vue-router";
import StatusBadge from "./StatusBadge.vue";

const props = defineProps<{
  agendamento: Agendamento;
}>();


const router = useRouter();

</script>
