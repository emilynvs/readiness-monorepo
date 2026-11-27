import api from "./api";
import { Tarefa } from "../types";
import { CreateTarefaDTO } from "./dto/tarefa.dto";

export const tarefaService = {
  listar: async (): Promise<Tarefa[]> => {
    const response = await api.get("/tarefas");
    return response.data;
  },

  criar: async (createTarefaDTO: CreateTarefaDTO) => {
    const response = await api.post("/tarefas/criar", createTarefaDTO);
    return response.data;
  },

  atualizarCheck: async (id: string) => {
    const response = await api.put(`/tarefas/atualizarCheck/${id}`);
    return response.data;
  },

  atualizarTarefa: async (id: string, texto: string, descricao: string) => {
    const response = await api.put(`/tarefas/atualizarTarefa/${id}`, {
      titulo: texto,
      descricao: descricao,
    });

    return response.data;
  },

  deletarTarefa: async (id: string) => {
    const response = await api.delete(`/tarefas/deletarTarefa/${id}`);
    return response.data;
  },
};
