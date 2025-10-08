import React from "react";
import { TableBody } from "./TableBody";

export const TableContainer = ({ gastos }) => {
  return (
    <div className="relative overflow-x-auto rounded-2xl">
      <table className="w-full text-sm text-left rtl:text-right text-gray-900">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr className=" boder-b-2 border-b-gray-800">
            <th scope="col" className="px-6 py-3">
              Monto
            </th>
            <th scope="col" className="px-6 py-3">
              Categoria
            </th>
            <th scope="col" className="px-6 py-3">
              Fecha
            </th>
            <th scope="col" className="px-6 py-3">
              Descripción
            </th>
            <th scope="col" className="px-6 py-3">
              Acciones
            </th>
          </tr>
        </thead>
        <TableBody gastos={gastos} />
      </table>
    </div>
  );
};
