import { ErrorMessage, Field } from "formik";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  className = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div
      className={
        type === "checkbox"
          ? `flex flex-col gap-1.5 ${className}`
          : `flex flex-col gap-4.5 ${className}`
      }
    >
      <label
        htmlFor={name}
        className="text-default-black font-[DanaNumberBold]"
      >
        {label}
      </label>
      <div className="relative w-full">
        <Field
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          className="w-full h-11 px-4 rounded-3xl border border-medium-gray text-dark-gray focus:outline-none focus:border-purple-primary focus:bg-input-bg-normal placeholder:text-sm transition-colors"
          {...props}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-3 top-1/2 -translate-y-1/2 hover:text-purple-primary transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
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
