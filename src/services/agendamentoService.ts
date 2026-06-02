import axios from "axios";
import type Agendamento from "../interfaces/Agendamento";


const API_URL = "http://localhost:3000";

const http = axios.create({
  baseURL: API_URL,
});


export async function listarAgendamentos() {
  const response = await http.get("/agendamentos");
  return response.data;
}

export async function buscarAgendamentoPorId(id: string) {
  const response = await http.get(`/agendamentos/${id}`);
  return response.data;
}

export async function criarAgendamento(dados: Omit<Agendamento, "id">) {
  await http.post<Agendamento>("/agendamentos", dados);
}