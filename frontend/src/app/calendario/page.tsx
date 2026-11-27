"use client";

import Label from "@/components/atoms/label/Label";
import Card from "@/components/molecules/card/Card";
import Calendar from "@/components/organisms/calendario/Calendario";
import { useTarefas } from "@/context/TarefaContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

// export default function Concluidas() {
//   const router = useRouter();
//   const pararEVoltar = () => {
//     setAtivo(false);
//     router.push("/");
//   };

//   const [ativo, setAtivo] = useState(false);
//   const { tarefas } = useTarefas();
//   const tarefasFiltradas = tarefas.filter(
//     (tarefa) => tarefa.concluido === true,
//   );

//   return (
//     <section className="m-5">
//       <Label text={"EM DESENVOLVIMENTO"} />
//     </section>
//   );
// }

export default function Calendario() {
  return <Calendar />;
}
