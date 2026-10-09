import React from "react";
import label, { Field } from "formik";

const InputField = ({ label, name, type = "text", placeholder }) => {
  return (
    <div className="flex flex-col gap-5">
      <label htmlFor={name} className="text-[#2F2F2F]"></label>
      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-3xl border border-[#BFBFBF] text-[#707070] focus:outline-none"
      />
    </div>
  );
};

export default InputField;
