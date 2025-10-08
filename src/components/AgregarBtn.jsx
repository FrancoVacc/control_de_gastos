import { IoMdAdd } from "react-icons/io";
import { IconContext } from "react-icons";

export const AgregarBtn = ({ modalState, setModalState }) => {
  return (
    <div
      className=" rounded-full bg-green-600 hover:bg-green-800 fixed bottom-10 right-100"
      onClick={() => {
        if (modalState == true) {
          setModalState(false);
        } else {
          setModalState(true);
        }
      }}
    >
      <IconContext.Provider value={{ size: "5rem" }}>
        <div>
          <IoMdAdd />
        </div>
      </IconContext.Provider>
    </div>
  );
};
