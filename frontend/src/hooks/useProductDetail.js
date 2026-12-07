import { useEffect, useState } from 'react';
import { getProductById } from '../services/productService';
import { getManufacturerById } from '../services/manufacturerService';

/**
 * Busca un producto por id y, si tiene fabricante asociado, trae también sus datos.
 * @param {number|string|null|undefined} productId
 * @returns {{ product: object|null, manufacturer: object|null, loading: boolean, error: string|null }}
 */
export function useProductDetail(productId) {
  const [state, setState] = useState({
    product: null,
    manufacturer: null,
    error: null,
  });
  const [loadedId, setLoadedId] = useState(null);

  useEffect(() => {
    if (!productId) {
      return undefined;
    }

    const controller = new AbortController();
    let isActive = true;

    async function loadDetail() {
      try {
        const prod = await getProductById(productId, controller.signal);
        if (!isActive) return;

        let mfr = null;
        if (prod?.manufacturerId) {
          mfr = await getManufacturerById(prod.manufacturerId, controller.signal);
          if (!isActive) return;
        }

        setState({ product: prod, manufacturer: mfr, error: null });
      } catch (err) {
        if (err?.name === 'AbortError' || !isActive) return;
        setState({
          product: null,
          manufacturer: null,
          error: err?.message || 'Error al cargar el detalle del producto',
        });
      } finally {
        if (isActive) {
          // Marca qué id terminó de cargarse para derivar loading sin parpadeos
          setLoadedId(productId);
        }
      }
    }

    loadDetail();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [productId]);

  if (!productId) {
    return {
      product: null,
      manufacturer: null,
      loading: false,
      error: null,
    };
  }

  return {
    product: state.product,
    manufacturer: state.manufacturer,
    loading: loadedId !== productId,
    error: state.error,
  };
}