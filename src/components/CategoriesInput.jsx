import React from "react";

const CategoriesInput = ({ category, value, handleChange }) => {
  return (
    <div className="flex flex-col">
      <label htmlFor="">Categorías</label>
      <select
        name="categoria"
        id=""
        value={value}
        onChange={handleChange}
        className="px-5 py-2 rounded-sm bg-green-100"
      >
        <option value="">- Seleccione una opción -</option>
        {category.map((item) => (
          <option value={item.id} key={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoriesInput;
