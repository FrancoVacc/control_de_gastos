import React from "react";
import { Accion } from "./Accion";

export const TableBody = ({ gastos }) => {
  return (
    <tbody>
      {gastos.map((item) => (
        <tr className="bg-white border-b  border-gray-200 hover:bg-gray-300">
          <td className="px-6 py-4">{item.monto}</td>
          <td className="px-6 py-4">{item.categoria}</td>
          <td className="px-6 py-4">{item.fecha}</td>
          <td className="px-6 py-4">{item.descripcion}</td>
          <td>
            <Accion />
          </td>
        </tr>
      ))}
    </tbody>
  );
};
