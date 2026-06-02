<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Detalhes do Agendamento #{{ agendamento.id }}</h2>
      <RouterLink to="/" class="btn btn-outline-secondary">
        Voltar
      </RouterLink>
    </div>

    <div class="row g-4">
      <div class="col-12">
        <div class="card">
          <div class="card-header bg-dark text-white">
            📋 Dados do agendamento
          </div>
          <div class="card-body">
            <p>Nome do Cliente: {{ agendamento.clienteNome }}</p>
            <p>Serviço: {{ agendamento.servico }}</p>
            <p>
              Data e Horário: {{ agendamento.data }} - {{ agendamento.hora }}
            </p>
            <p>Barbeiro: {{ agendamento.barbeiro }}</p>
            <p class="d-flex align-items-center gap-2">
              Status:
              <StatusBadge :status="agendamento.status" />
            </p>
          </div>
        </div>
      </div>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import type Agendamento from "../interfaces/Agendamento";
import { buscarAgendamentoPorId } from "../services/agendamentoService";
import StatusBadge from "@/components/StatusBadge.vue";

const route = useRoute();
const router = useRouter();

const agendamento = ref({} as Agendamento);


async function buscarAgendamento() {
  const id = route.params.id as string;

  const resAgendamento = await buscarAgendamentoPorId(id);
  agendamento.value = resAgendamento;
}

onMounted(buscarAgendamento);
</script>
