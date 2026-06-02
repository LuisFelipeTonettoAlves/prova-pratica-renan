<template>
  <div class="container">
    <h2 class="mb-4">📅 Agendamentos do Dia</h2>

    <button type="button" class="btn btn-primary">Novo Agendamento
      <RouterLink to='/cadastro'></RouterLink>
    </button>

    <div class="row g-4">
      <div v-for="agendamento in agendamentos" :key="agendamento.id" class="col-12 col-sm-6 col-lg-3">
        <AgendamentoCard :agendamento="agendamento"/>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AgendamentoCard from '../components/AgendamentoCard.vue'
import type Agendamento from '../interfaces/Agendamento'
import { listarAgendamentos, criarAgendamento } from '../services/agendamentoService'

const agendamentos = ref([] as Agendamento[])

async function buscarAgendamentos() {
    const response = await listarAgendamentos()
    agendamentos.value = response
}

onMounted(buscarAgendamentos)
</script>