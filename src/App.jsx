import { Title } from "./components/Title";
import { Container } from "./components/Container";
import { useEffect, useState } from "react";
import { AgregarBtn } from "./components/AgregarBtn";
import { ModalContainer } from "./components/ModalContainer";

function App() {
  const [category, setCategory] = useState([]);
  const [gastos, setGastos] = useState([]);
  const [modalState, setModalState] = useState(false);

  useEffect(() => {
    const getGastos = async () => {
      try {
        const res = await fetch("./data/gastos.json");
        if (!res.ok) {
          throw new Error();
        }
        const json = await res.json();
        setGastos(json);
      } catch (error) {
        console.log(error);
      }
    };

    const getCategories = async () => {
      try {
        const res = await fetch("./data/categorias.json");
        if (!res.ok) {
          throw new Error();
        }
        const json = await res.json();
        setCategory(json);
      } catch (error) {
        console.log(error);
      }
    };
    getCategories();
    getGastos();
  }, []);

  return (
    <div className="bg-gray-900 h-[100dvh] px-[500px]">
      <Title />
      <Container category={category} gastos={gastos} />
      <AgregarBtn setModalState={setModalState} modalState={modalState} />
      <ModalContainer
        modalState={modalState}
        setModalState={setModalState}
        category={category}
      />
    </div>
  );
}

export default App;
