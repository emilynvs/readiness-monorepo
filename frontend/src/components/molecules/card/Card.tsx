import Button from "@/components/atoms/button/button";
import Label from "@/components/atoms/label/Label";
import Check from "@/utils/icon/check";
import theme from "@/utils/theme";
import Delete from "@/utils/icon/delete";
import Edit from "@/utils/icon/edit";

const Card = ({
  text,
  descricao,
  id,
  onEdit,
  onDelete,
  onConcluido,
  concluido,
}: any) => {
  const changeColor = (concluido: any) => {
    return concluido
      ? "bg-green-500 border-2 border-solid border-slate-600 text-white  hover:bg-green-600"
      : "bg-white text-black border-2 border-solid border-slate-600 hover:bg-green-600 hover:text-white hover:border-transparent";
  };
  return (
    <div
      className={`border-2 border-solid border-slate-600 rounded-xl p-2 flex flex-row gap-2 m-2 bg-slate-900 w-5/6`}
      key={id}
    >
      <div className="flex flex-col w-5/6">
        <div className="flex items-center gap-2">
          <Button
            radios={theme.border.radios.xLarge}
            onClick={onConcluido}
            padding="p-1"
            paddingX="px-1"
            borderColor={theme.border.color.cornflowerBlue}
            backgroundColor={changeColor(concluido)}
          >
            <Check />
          </Button>
          <Label
            textSize={theme.font.size.medium}
            text={text}
            textColor={"#E5E7EB"}
            textWeigh={"font-[500]"}
            maxCaracteres={70}
          />
        </div>

        <div className="flex px-9">
          <Label
            textSize={theme.font.size.xSmall}
            textColor={"#AEB5C2"}
            text={descricao || " "}
            textWeigh={"font-[400]"}
            maxCaracteres={40}
          />
        </div>
      </div>

      <div className="flex w-full  justify-end">
        <div>
          <div className="flex gap-1">
            <Button
              radios={theme.border.radios.xLarge}
              onClick={onEdit}
              padding="p-1"
              paddingX="px-1"
              borderColor={theme.border.color.cornflowerBlue}
              backgroundColor={"bg-white"}
            >
              <Edit />
            </Button>
            <Button
              radios={theme.border.radios.xLarge}
              onClick={onDelete}
              padding="p-1"
              paddingX="px-1"
              borderColor={theme.border.color.cornflowerBlue}
              backgroundColor={"bg-white"}
            >
              <Delete />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
