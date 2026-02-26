'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { CreateClienteDto, CreateContactoDto, TipoCliente, TipoContacto } from '@/types/cliente';
import { clientesApi } from '@/lib/api';

interface CreateClienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateClienteDto) => Promise<void>;
}

type TabType = 'datos' | 'contactos';

interface ContactoForm {
  id: string;
  tipoContactoId: number | '';
  descripcion: string;
}

export default function CreateClienteModal({ isOpen, onClose, onSubmit }: CreateClienteModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('datos');
  const [tiposCliente, setTiposCliente] = useState<TipoCliente[]>([]);
  const [tiposContacto, setTiposContacto] = useState<TipoContacto[]>([]);

  const [formData, setFormData] = useState({
    nombreRazonSocial: '',
    documentoIdentificacion: '',
    fechaNacimiento: '',
    tipo: '' as '' | 'Cliente' | 'Prospecto',
    estaActivo: true,
  });

  const [contactos, setContactos] = useState<ContactoForm[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadTipos();
    }
  }, [isOpen]);

  const loadTipos = async () => {
    try {
      const [tiposClienteData, tiposContactoData] = await Promise.all([
        clientesApi.getTiposCliente(),
        clientesApi.getTiposContacto(),
      ]);
      setTiposCliente(tiposClienteData);
      setTiposContacto(tiposContactoData);
    } catch (error) {
      console.error('Error cargando tipos:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombreRazonSocial.trim()) {
      newErrors.nombreRazonSocial = 'El Nombre o Razón Social es obligatorio';
    }

    if (!formData.documentoIdentificacion.trim()) {
      newErrors.documentoIdentificacion = 'El Documento de Identificación es obligatorio';
    }

    if (!formData.tipo) {
      newErrors.tipo = 'El Tipo es obligatorio';
    }

    contactos.forEach((contacto, index) => {
      if (!contacto.tipoContactoId) {
        newErrors[`contacto_tipo_${index}`] = 'Seleccione un tipo de contacto';
      }
      if (!contacto.descripcion.trim()) {
        newErrors[`contacto_desc_${index}`] = 'Ingrese la descripción';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      if (Object.keys(errors).some((key) => key.startsWith('contacto_'))) {
        setActiveTab('contactos');
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const contactosDto: CreateContactoDto[] = contactos
        .filter((c) => c.tipoContactoId && c.descripcion.trim())
        .map((c) => ({
          tipoContactoId: c.tipoContactoId as number,
          descripcion: c.descripcion,
        }));

      await onSubmit({
        ...formData,
        tipo: formData.tipo as 'Cliente' | 'Prospecto',
        fechaNacimiento: formData.fechaNacimiento || undefined,
        contactos: contactosDto.length > 0 ? contactosDto : undefined,
      });

      resetForm();
    } catch {
      // Error handling is done in parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nombreRazonSocial: '',
      documentoIdentificacion: '',
      fechaNacimiento: '',
      tipo: '',
      estaActivo: true,
    });
    setContactos([]);
    setErrors({});
    setActiveTab('datos');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const addContacto = () => {
    setContactos([
      ...contactos,
      {
        id: Date.now().toString(),
        tipoContactoId: '',
        descripcion: '',
      },
    ]);
  };

  const removeContacto = (id: string) => {
    setContactos(contactos.filter((c) => c.id !== id));
  };

  const updateContacto = (id: string, field: keyof ContactoForm, value: string | number) => {
    setContactos(
      contactos.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Crear Nuevo Cliente</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <div className="border-b">
          <div className="flex">
            <button
              type="button"
              onClick={() => setActiveTab('datos')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'datos'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Datos Generales
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('contactos')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'contactos'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Contactos
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
          {activeTab === 'datos' && (
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre o Razón Social <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nombreRazonSocial}
                  onChange={(e) => setFormData({ ...formData, nombreRazonSocial: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.nombreRazonSocial ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ingrese el nombre o razón social"
                />
                {errors.nombreRazonSocial && (
                  <p className="text-red-500 text-xs mt-1">{errors.nombreRazonSocial}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Documento de Identificación <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.documentoIdentificacion}
                  onChange={(e) =>
                    setFormData({ ...formData, documentoIdentificacion: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.documentoIdentificacion ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ingrese el documento de identificación"
                />
                {errors.documentoIdentificacion && (
                  <p className="text-red-500 text-xs mt-1">{errors.documentoIdentificacion}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Nacimiento
                </label>
                <input
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.tipo}
                  onChange={(e) =>
                    setFormData({ ...formData, tipo: e.target.value as '' | 'Cliente' | 'Prospecto' })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.tipo ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Seleccione un tipo</option>
                  {tiposCliente.map((tipo) => (
                    <option key={tipo.idTipoCliente} value={tipo.descripcion}>
                      {tipo.descripcion}
                    </option>
                  ))}
                </select>
                {errors.tipo && <p className="text-red-500 text-xs mt-1">{errors.tipo}</p>}
              </div>
            </div>
          )}

          {activeTab === 'contactos' && (
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">Información de Contacto</span>
                <button
                  type="button"
                  onClick={addContacto}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Plus size={16} />
                  Agregar Contacto
                </button>
              </div>

              <div className="space-y-4">
                {contactos.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">
                    No hay contactos agregados. Haz clic en &quot;Agregar Contacto&quot; para añadir uno.
                  </p>
                ) : (
                  contactos.map((contacto, index) => (
                    <div
                      key={contacto.id}
                      className="flex gap-3 items-start p-3 bg-gray-50 rounded-md"
                    >
                      <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Tipo Contacto
                        </label>
                        <select
                          value={contacto.tipoContactoId}
                          onChange={(e) =>
                            updateContacto(
                              contacto.id,
                              'tipoContactoId',
                              e.target.value ? parseInt(e.target.value) : ''
                            )
                          }
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${
                            errors[`contacto_tipo_${index}`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Seleccione tipo</option>
                          {tiposContacto.map((tipo) => (
                            <option key={tipo.idTipoContacto} value={tipo.idTipoContacto}>
                              {tipo.descripcion}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Descripción
                        </label>
                        <input
                          type="text"
                          value={contacto.descripcion}
                          onChange={(e) =>
                            updateContacto(contacto.id, 'descripcion', e.target.value)
                          }
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${
                            errors[`contacto_desc_${index}`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Ingrese el valor"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => removeContacto(contacto.id)}
                        className="mt-6 p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div className="flex gap-3 p-4 border-t bg-gray-50">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
