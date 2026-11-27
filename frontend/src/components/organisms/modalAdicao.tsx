import { useEffect, useState } from "react";
import Button from "../atoms/button/button";
import Input from "../atoms/input/Input";
import Label from "../atoms/label/Label";
import theme from "@/utils/theme";

const Modal = ({
  open,
  textoTitulo,
  onClose,
  onSave,
  onChange,
  criadoEm,
  descricao,
  title,
}: any) => {
  const [novoTexto, setNovoTexto] = useState("");
  const [novaDescricao, setNovaDescricao] = useState("");
  const tam = textoTitulo?.length;
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  useEffect(() => {
    if (open) {
      setNovoTexto(textoTitulo);
      setNovaDescricao(descricao);
    }
  }, [open, textoTitulo, descricao]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center backdrop-blur-md bg-black/50">
      <div
        className={`w-160 modal h-100 flex flex-col ${theme.colors.bgPrimary.slate900} gap-5 p-7 rounded-2xl border-3 border-solid ${theme.border.color.slate600} `}
      >
        <div>
          <Label text={title} textSize={theme.font.size.xLarge} />

          <Label text={formatted} />
        </div>
        <div>
          <Label text={"Título"} />
          <Input
            width={"w-full"}
            textColor={"text-white"}
            onChange={(e: any) => {
              setNovoTexto(e.target.value);
            }}
            value={novoTexto}
            borderRadios={theme.border.radios.large}
            focusBorder={theme.border.color.warning}
            borderColor={theme.border.color.slate600}
            height={"h-10"}
          />
        </div>
        <div>
          <Label text={"Descrição"} />
          <Input
            value={novaDescricao}
            onChange={(event: any) => {
              setNovaDescricao(event.target.value);
            }}
            width={"w-full"}
            textColor={"text-white"}
            borderRadios={theme.border.radios.large}
            focusBorder={theme.border.color.warning}
            borderColor={theme.border.color.slate600}
            height={"h-25"}
          />
        </div>
        <div className="modal-actions flex flex-row gap-3 justify-end">
          <Button
            onClick={onClose}
            textColor={"text-white"}
            radios={theme.border.radios.large}
            onHover={theme.colors.bgHover.danger}
            borderColor={theme.border.color.slate600}
          >
            Cancelar
          </Button>
          <Button
            onClick={() => {
              onSave(novoTexto, novaDescricao);
              setNovaDescricao("");
              setNovoTexto("");
            }}
            radios={theme.border.radios.large}
            textColor={"text-white"}
            onHover={theme.colors.bgHover.green}
            borderColor={theme.border.color.slate600}
          >
            Salvar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
