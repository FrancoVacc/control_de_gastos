import React from "react";
import Input from "./Input";
import CategoriesInput from "./CategoriesInput";

export const Filters = ({ category }) => {
  return (
    <div className="w-[100%] p-5 flex flex-row justify-between">
      <Input title={"Fecha de inicio"} type={"date"} />
      <Input title={"Fecha de fin"} type={"date"} />
      <CategoriesInput category={category} />
    </div>
  );
};
