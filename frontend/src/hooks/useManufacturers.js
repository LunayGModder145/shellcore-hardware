import { useEffect, useState } from 'react';
import { getManufacturers } from '../services/manufacturerService';

/**
 * Carga la lista de fabricantes y expone estado de carga y error.
 * @returns {{ manufacturers: Array<object>, loading: boolean, error: string|null }}
 */
export function useManufacturers() {
  const [manufacturers, setManufacturers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadManufacturers() {
      setLoading(true);
      setError(null);

      try {
        const list = await getManufacturers(controller.signal);
        if (!isActive) return;
        setManufacturers(Array.isArray(list) ? list : []);
      } catch (err) {
        if (err?.name === 'AbortError' || !isActive) return;
        setError(err?.message || 'Error al cargar los fabricantes');
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadManufacturers();

    return () => {
      // Evita actualizar estado si el componente se desmonta o cambia
      isActive = false;
      controller.abort();
    };
  }, []);

  return { manufacturers, loading, error };
}