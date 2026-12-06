import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../services/productService';

const INITIAL_PAGINATION = {
  page: 1,
  pageSize: 10,
  totalItems: 0,
  totalPages: 1,
  hasPrevPage: false,
  hasNextPage: false,
};

/**
 * Hook para consultar y controlar el catálogo de productos desde la API.
 * @param {object} [initialFilters]
 * @param {number} [initialFilters.page=1]
 * @param {'relevance'|'price'|'name'} [initialFilters.sortBy='relevance']
 * @param {'ASC'|'DESC'} [initialFilters.order='DESC']
 * @param {string} [initialFilters.q='']
 */
export function useProducts(initialFilters = {}) {
  const [filters, setFilters] = useState({
    page: initialFilters.page ?? 1,
    sortBy: initialFilters.sortBy ?? 'relevance',
    order: initialFilters.order ?? 'DESC',
    q: initialFilters.q ?? '',
  });

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(INITIAL_PAGINATION);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function fetchCatalog() {
      setLoading(true);
      setError(null);

      try {
        const result = await getProducts(filters, controller.signal);
        if (!isActive) return;

        setProducts(Array.isArray(result?.data) ? result.data : []);
        setPagination(result?.pagination ?? INITIAL_PAGINATION);
      } catch (err) {
        if (err?.name === 'AbortError' || !isActive) return;
        setError(err?.message || 'Error al cargar los productos');
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchCatalog();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [filters, reloadTick]);

  const setPage = useCallback((page) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const setSearchQuery = useCallback((q) => {
    setFilters((prev) => ({ ...prev, q, page: 1 }));
  }, []);

  const setSorting = useCallback((sortBy, order) => {
    setFilters((prev) => ({
      ...prev,
      sortBy,
      order: order ?? (sortBy === 'price' ? 'ASC' : 'DESC'),
      page: 1,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ page: 1, sortBy: 'relevance', order: 'DESC', q: '' });
  }, []);

  const reload = useCallback(() => {
    setReloadTick((tick) => tick + 1);
  }, []);

  return {
    products,
    pagination,
    filters,
    loading,
    error,
    setPage,
    setSearchQuery,
    setSorting,
    resetFilters,
    reload,
  };
}