import React from "react";

const Input = ({ title, type, value, handleChange }) => {
  if (title == "descripcion") {
    return (
      <div className="flex flex-col">
        <label htmlFor="">Descripción</label>
        <textarea
          id=""
          name={title.toLowerCase()}
          onChange={handleChange}
          className="px-5 py-2 rounded-md bg-green-100 resize-none h-[200px]"
        >
          {value}
        </textarea>
      </div>
    );
  }

  if (type == "button") {
    return (
      <div className="w-full text-center mt-5">
        <button
          type="submit"
          className="p-5 rounded-sm text-gray-900 bg-green-900 hover:bg-green-800 text-xl"
        >
          {title}
        </button>
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      <label htmlFor="">{title}</label>
      <input
        type={type}
        className="px-5 py-2 rounded-sm bg-green-100"
        name={title.toLowerCase()}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;
