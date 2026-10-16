import { ErrorMessage, Field } from "formik";

const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  className = "",
  ...props
}) => {
  return (
    <div
      className={
        type === "checkbox"
          ? `flex flex-col gap-1.5 ${className}`
          : `flex flex-col gap-4.5 ${className}`
      }
    >
      <label htmlFor={name} className="text-default-black font-[DanaNumberBold]">
        {label}
      </label>
      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-3xl border border-medium-gray text-dark-gray focus:outline-none focus:border-purple-primary placeholder:text-sm transition-colors"
        {...props}
      />
      {type !== "checkbox" && (
        <ErrorMessage
          name={name}
          component={"span"}
          className="text-error text-xs pr-2"
        />
      )}
    </div>
  );
};

export default InputField;
