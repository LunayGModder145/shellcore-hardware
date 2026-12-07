import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'shellcore_wishlist_ids';

/**
 * Lee los ids guardados en localStorage sin romper si el JSON está corrupto.
 * @returns {Array<number|string>}
 */
function readInitialWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Guarda y gestiona los ids de productos favoritos en localStorage.
 */
export function useWishlist() {
  const [wishlistIds, setWishlistIds] = useState(readInitialWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignora errores de cuota o modo privado si no puede escribir
    }
  }, [wishlistIds]);

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    isWishlisted,
    toggleWishlist,
    clearWishlist,
  };
}