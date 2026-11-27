"use client";

import { useState } from "react";
import Card from "@/components/molecules/card/Card";
import { useTarefas } from "@/context/TarefaContext";
import Modal from "../organisms/modalAdicao";
import { Tarefa } from "@/types";
import Label from "../atoms/label/Label";
import theme from "@/utils/theme";
import Button from "../atoms/button/button";

const Principal = () => {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [tarefaSelecionada, setTarefaSelecionada] = useState<Tarefa | null>(
    null,
  );

  const {
    tarefas,
    loading,
    updateCheck,
    addTarefa,
    deletarTarefa,
    updateTarefa,
  } = useTarefas();

  const handleAdicionar = async (titulo: string, descricao: string) => {
    if (!titulo.trim()) return;
    await addTarefa({ titulo, descricao });

    setOpenModal(false);
    setTitulo("");
    setDescricao("");
  };

  const handleConcluir = (t: any) => {
    return updateCheck(t.id);
  };

  const handleDeletar = (t: any) => {
    return deletarTarefa(t.id);
  };

  const handleAtualizar = (id: string, texto: string, descricao: string) => {
    updateTarefa(id, texto, descricao);
    setOpenEditModal(false);
    setTitulo("");
    setDescricao("");
  };
  return (
    <div className="min-h-screen flex flex-col p-4 static">
      <div className="flex sticky top-0 bg-[#0b111e] p-5">
        <Label text={"Caixa de entrada"} textSize={theme.font.size.xxLarge} />
      </div>

      <div className="flex flex-col w-full gap-1">
        {tarefas.map((t) => {
          return (
            <div key={t.id} className="flex justify-center">
              <Card
                text={t.titulo}
                key={t.id}
                concluido={t.concluido}
                onDelete={() => handleDeletar(t)}
                onConcluido={() => handleConcluir(t)}
                descricao={t.descricao}
                onEdit={() => {
                  setTarefaSelecionada(t);
                  setOpenEditModal(true);
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-end m-4">
        <Button
          onClick={() => setOpenModal(true)}
          label={"+"}
          backgroundColor={theme.colors.bgPrimary.slate900}
          textSize={theme.font.size.xxxLarge}
          radios={theme.border.radios.full}
          borderColor={theme.border.color.slate600}
          paddingX={"px-4 py-2"}
          onHover={theme.colors.bgHover.slate600}
          props={"fixed bottom-2"}
        />
      </div>
      <Modal
        open={openModal}
        title={"Adicionando tarefa"}
        onSave={(titulo: string, descricao: string) =>
          handleAdicionar(titulo, descricao)
        }
        onClose={() => setOpenModal(false)}
      />
      <Modal
        open={openEditModal}
        title={"Editar tarefa"}
        textoTitulo={tarefaSelecionada?.titulo}
        descricao={tarefaSelecionada?.descricao}
        onSave={(titulo: string, descricao: string) => {
          if (!tarefaSelecionada) return;
          handleAtualizar(tarefaSelecionada.id, titulo, descricao);
        }}
        onClose={() => setOpenEditModal(false)}
      />
    </div>
  );
};

export default Principal;
