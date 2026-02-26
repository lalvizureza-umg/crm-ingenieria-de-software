'use client';

import { Cliente } from '@/types/cliente';
import { Edit, XCircle, CheckCircle } from 'lucide-react';

interface ClientesTableProps {
  clientes: Cliente[];
  onEdit: (cliente: Cliente) => void;
  onToggleStatus: (cliente: Cliente) => void;
}

export default function ClientesTable({ clientes, onEdit, onToggleStatus }: ClientesTableProps) {
  const getTipoBadge = (tipo: string) => {
    const isCliente = tipo === 'Cliente';
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium border ${
          isCliente
            ? 'bg-blue-50 text-blue-600 border-blue-200'
            : 'bg-purple-50 text-purple-600 border-purple-200'
        }`}
      >
        {tipo}
      </span>
    );
  };

  const getEstadoBadge = (activo: boolean) => {
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium border ${
          activo
            ? 'bg-green-50 text-green-600 border-green-200'
            : 'bg-red-50 text-red-600 border-red-200'
        }`}
      >
        {activo ? 'Activo' : 'Inactivo'}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-4 px-4 font-medium text-gray-600 text-sm">
              Nombre o Razón Social
            </th>
            <th className="text-left py-4 px-4 font-medium text-gray-600 text-sm">
              Documento de Identificación
            </th>
            <th className="text-left py-4 px-4 font-medium text-gray-600 text-sm">Tipo</th>
            <th className="text-left py-4 px-4 font-medium text-gray-600 text-sm">Estado</th>
            <th className="text-left py-4 px-4 font-medium text-gray-600 text-sm">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.idCliente} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-4 px-4 text-gray-800">{cliente.nombreRazonSocial}</td>
              <td className="py-4 px-4 text-gray-800">{cliente.documentoIdentificacion}</td>
              <td className="py-4 px-4">
                {getTipoBadge(cliente.tipoCliente?.descripcion || 'Cliente')}
              </td>
              <td className="py-4 px-4">{getEstadoBadge(cliente.estaActivo)}</td>
              <td className="py-4 px-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(cliente)}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    <Edit size={14} />
                    Editar
                  </button>
                  <button
                    onClick={() => onToggleStatus(cliente)}
                    className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition-colors ${
                      cliente.estaActivo
                        ? 'text-red-600 hover:bg-red-50'
                        : 'text-green-600 hover:bg-green-50'
                    }`}
                  >
                    {cliente.estaActivo ? (
                      <>
                        <XCircle size={14} />
                        Inactivar
                      </>
                    ) : (
                      <>
                        <CheckCircle size={14} />
                        Activar
                      </>
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
