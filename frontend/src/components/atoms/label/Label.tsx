const Label = ({
  textColor,
  textSize,
  text,
  maxCaracteres,
  textWeigh,
}: any) => {
  if (maxCaracteres > 0 && text.length > maxCaracteres) {
    text = text.slice(0, maxCaracteres) + "...";
  }
  return <p className={`${textColor} ${textSize} ${textWeigh}`}>{text}</p>;
};

export default Label;
