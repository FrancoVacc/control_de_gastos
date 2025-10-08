import { Filters } from "./Filters";
import { TableContainer } from "./TableContainer";

export const Container = ({ category, gastos }) => {
  return (
    <div className="p-5 w-[90%] mt-10 mx-auto rounded-2xl bg-green-500">
      <h2 className="text-2xl font-semibold text-gray-800">
        Listado de Gastos
      </h2>
      <Filters category={category} />
      <TableContainer gastos={gastos} />
    </div>
  );
};
