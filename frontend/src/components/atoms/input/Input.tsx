const Input = ({
  placeholder,
  backgroundColor,
  borderColor,
  borderRadios,
  width,
  value,
  onChange,
  height,
  focusBorder,
  textColor,
  borderLine = "border-2",
}: any) => {
  return (
    <textarea
      placeholder={placeholder}
      className={`${borderLine} ${textColor}  ${borderColor} ${borderRadios} p-2 ${width} resize-none overflow-hidden ${height} focus:${focusBorder} focus:outline-none`}
      value={value}
      onChange={onChange}
    />
  );
};

export default Input;
