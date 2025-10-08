import { IconContext } from "react-icons";
import { IoMdCloseCircle } from "react-icons/io";

export const CloseModalBtn = ({ setModalState, setGasto }) => {
  return (
    <div className="p-5 flex justify-between ">
      <h2 className="text-2xl font-semibold text-gray-800">Nuevo Gasto</h2>
      <IconContext.Provider value={{ size: "1.5rem" }}>
        <IoMdCloseCircle
          onClick={() => {
            setGasto({
              monto: "",
              fecha: "",
              descripcion: "",
              categoria: "",
            });
            setModalState(false);
          }}
        />
      </IconContext.Provider>
    </div>
  );
};
