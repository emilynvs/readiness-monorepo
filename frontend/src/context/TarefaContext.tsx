"use client";

import { CreateTarefaDTO } from "@/services/dto/tarefa.dto";
import { tarefaService } from "@/services/tarefaService";
import { Tarefa } from "@/types";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface TarefaContextData {
  tarefas: Tarefa[];
  addTarefa: (createTarefaDTO: CreateTarefaDTO) => Promise<void>;
  loading: boolean;
  updateCheck: (id: string) => Promise<void>;
  deletarTarefa: (id: string) => Promise<void>;
  updateTarefa: (id: string, texto: string, descricao: string) => Promise<void>;
}

const TarefaContext = createContext<TarefaContextData>({} as TarefaContextData);

export const TarefaProvider = ({ children }: { children: ReactNode }) => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTarefas = async () => {
      try {
        const dados = await tarefaService.listar();
        setTarefas(dados);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    loadTarefas();
  }, []);

  const addTarefa = async (createTarefaDTO: CreateTarefaDTO) => {
    try {
      if (createTarefaDTO.descricao == undefined)
        createTarefaDTO.descricao = "";
      const novaTarefa = await tarefaService.criar(createTarefaDTO);
      setTarefas((prev) => [...prev, novaTarefa]);
    } catch (error) {
      console.error("Erro ao criar tarefa: ", error);
    }
  };

  const updateCheck = async (id: string) => {
    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, concluido: !t.concluido } : t)),
    );
    try {
      const checkAtualizado = await tarefaService.atualizarCheck(id);
    } catch (error) {
      console.error("Erro ao localizar tarefa", error);
    }
  };

  const updateTarefa = async (id: string, texto: string, descricao: string) => {
    try {
      const response = await tarefaService.atualizarTarefa(
        id,
        texto,
        descricao,
      );

      setTarefas((tarefasAtuais) =>
        tarefasAtuais.map((tarefa) =>
          tarefa.id === id
            ? { ...tarefa, titulo: texto, descricao: descricao }
            : tarefa,
        ),
      );
      return response;
    } catch (error) {
      console.error(error);
    }
  };
  const deletarTarefa = async (id: string) => {
    try {
      await tarefaService.deletarTarefa(id);

      setTarefas((prev) => {
        const filtradas = prev.filter((tarefa) => tarefa.id !== id);

        return filtradas;
      });
    } catch (error) {
      console.error("ERRO:", error);
    }
  };

  return (
    <TarefaContext.Provider
      value={{
        tarefas,
        updateCheck,
        updateTarefa,
        addTarefa,
        loading,
        deletarTarefa,
      }}
    >
      {children}
    </TarefaContext.Provider>
  );
};

export const useTarefas = () => useContext(TarefaContext);
