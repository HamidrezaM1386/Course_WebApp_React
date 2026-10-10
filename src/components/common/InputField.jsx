import React from "react";
import { Field } from "formik";

const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  className = "",
}) => {
  return (
    <div
      className={
        type === "checkbox"
          ? `flex flex-col gap-1.5 h-21 ${className}`
          : `flex flex-col gap-4.5 h-21 ${className}`
      }
    >
      <label htmlFor={name} className="text-[#2F2F2F]">
        {label}
      </label>
      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-3xl border border-[#BFBFBF] text-[#707070] focus:outline-none placeholder:text-sm"
      />
    </div>
  );
};

export default InputField;
