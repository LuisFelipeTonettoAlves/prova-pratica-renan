<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">Novo Agendamento</h2>

        <div class="mb-3">
          <div class="mb-3">
          <label class="form-label">Nome do Cliente</label>
          <input class="form-control" rows="3" v-model="form.clienteNome" required></input>
        </div>
        </div>

        <div class="mb-3">
          <label class="form-label">Descrição do serviço</label>
          <textarea class="form-control" rows="3" v-model="form.servico" required></textarea>
        </div>


        <div class="mb-4">
          <label class="form-label">Data e Hora </label>
          <input type="date" class="form-control" v-model="form.data" required/>
          <input type="time" class="form-control" v-model="form.hora" required/>
        </div>

        <div class="mb-3">
          <label class="form-label">Barbeiro</label>
          <input class="form-control" rows="3" v-model="form.barbeiro" required></input>
        </div>

        <div class="mb-3">
          <label class="form-label">Status</label>
          <select class="form-select" v-model="form.status" required>
            <option value="" disabled>Selecione o status</option>
            <option>confirmado</option>
            <option>pendente</option>
            <option>cancelado</option>
          </select>
        </div>


        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-dark" @click="cadastrarAgendamento">Salvar</button>
          <RouterLink to="/" class="btn btn-outline-secondary">
            Cancelar
          </RouterLink>
        </div>

    </div>
  </div>
</template>

<script setup lang="ts">



import Agendamento from '@/interfaces/Agendamento';
import router from '@/router';
import { criarAgendamento } from '@/services/agendamentoService';
import { ref } from 'vue';


const form = ref({} as Agendamento)


async function cadastrarAgendamento() {
    const salvar = await criarAgendamento({
      clienteNome: form.value.clienteNome,
      servico: form.value.servico,
      data: form.value.data,
      hora: form.value.hora,
      barbeiro: form.value.barbeiro,
      status: form.value.status
    })
    form.value = {} as Agendamento
    router.push('/')

}
</script>