import React, { useState } from "react";
import { CloseModalBtn } from "./CloseModalBtn";
import { FormularioModal } from "./FormularioModal";

export const ModalContainer = ({ modalState, setModalState, category }) => {
  const [gasto, setGasto] = useState({
    monto: "",
    fecha: "",
    descripcion: "",
    categoria: "",
  });
  return (
    <div
      className={modalState ? "fixed top-0 left-0 w-full h-[100dvh]" : "hidden"}
    >
      <div className="w-[50%]  rounded-2xl bg-green-500  py-5 px-10 mx-auto my-10 ">
        <CloseModalBtn setModalState={setModalState} setGasto={setGasto} />
        <FormularioModal
          category={category}
          gasto={gasto}
          setGasto={setGasto}
        />
      </div>
    </div>
  );
};
