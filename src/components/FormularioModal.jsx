import CategoriesInput from "./CategoriesInput";
import Input from "./Input";

export const FormularioModal = ({ category, gasto, setGasto }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hola");
  };

  const handleChange = (e) => {
    setGasto({ ...gasto, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <Input
          type={"number"}
          title={"Monto"}
          value={gasto.monto}
          handleChange={handleChange}
        />
        <CategoriesInput
          category={category}
          value={gasto.categoria}
          handleChange={handleChange}
        />
        <Input
          type={"date"}
          title={"Fecha"}
          value={gasto.fecha}
          handleChange={handleChange}
        />
        <Input
          type={"textarea"}
          title={"descripcion"}
          value={gasto.descripcion}
          handleChange={handleChange}
        />
        <Input type={"button"} title={"Guardar"} />
      </form>
    </div>
  );
};
