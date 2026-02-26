'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import StatsCard from '@/components/StatsCard';
import ClientesTable from '@/components/ClientesTable';
import Pagination from '@/components/Pagination';
import CreateClienteModal from '@/components/CreateClienteModal';
import { Cliente, CreateClienteDto, ClienteStats } from '@/types/cliente';
import { clientesApi } from '@/lib/api';

const ITEMS_PER_PAGE = 8;

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    try {
      setIsLoading(true);
      const data = await clientesApi.getAll();
      setClientes(data);
    } catch {
      setErrorMessage('Error al cargar los clientes');
    } finally {
      setIsLoading(false);
    }
  };

  const stats: ClienteStats = useMemo(() => {
    const totalActivos = clientes.filter(
      (c) => c.estaActivo && c.tipoCliente?.descripcion === 'Cliente'
    ).length;
    const totalInactivos = clientes.filter(
      (c) => !c.estaActivo && c.tipoCliente?.descripcion === 'Cliente'
    ).length;
    const totalProspectos = clientes.filter(
      (c) => c.tipoCliente?.descripcion === 'Prospecto'
    ).length;

    return { totalActivos, totalInactivos, totalProspectos };
  }, [clientes]);

  const filteredClientes = useMemo(() => {
    if (!searchTerm.trim()) return clientes;

    const term = searchTerm.toLowerCase();
    return clientes.filter(
      (c) =>
        c.nombreRazonSocial.toLowerCase().includes(term) ||
        c.documentoIdentificacion.toLowerCase().includes(term)
    );
  }, [clientes, searchTerm]);

  const paginatedClientes = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredClientes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredClientes, currentPage]);

  const totalPages = Math.ceil(filteredClientes.length / ITEMS_PER_PAGE);

  const handleCreateCliente = async (data: CreateClienteDto) => {
    try {
      const response = await clientesApi.create(data);
      setSuccessMessage(response.message);
      setIsModalOpen(false);
      await loadClientes();

      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      const message = axiosError.response?.data?.message || 'Error al crear el cliente';
      setErrorMessage(message);
      setTimeout(() => setErrorMessage(null), 5000);
      throw error;
    }
  };

  const handleEdit = (cliente: Cliente) => {
    console.log('Editar cliente:', cliente);
  };

  const handleToggleStatus = (cliente: Cliente) => {
    console.log('Toggle status:', cliente);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Clientes</h1>

      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {errorMessage}
        </div>
      )}

      <div className="flex gap-4 mb-8">
        <StatsCard title="Total de clientes activos" value={stats.totalActivos} color="green" />
        <StatsCard title="Total de clientes inactivos" value={stats.totalInactivos} color="red" />
        <StatsCard title="Total de prospectos registrados" value={stats.totalProspectos} color="blue" />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 flex items-center justify-between border-b border-gray-200">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar clientes por nombre o documento..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors ml-4"
          >
            <Plus size={20} />
            Crear cliente
          </button>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Cargando clientes...</div>
        ) : paginatedClientes.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {searchTerm ? 'No se encontraron clientes con ese criterio de búsqueda' : 'No hay clientes registrados'}
          </div>
        ) : (
          <>
            <ClientesTable
              clientes={paginatedClientes}
              onEdit={handleEdit}
              onToggleStatus={handleToggleStatus}
            />
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredClientes.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </div>

      <CreateClienteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateCliente}
      />
    </div>
  );
}
