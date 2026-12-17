import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import type { Product, ProductsApiResponse } from './types';
import { Navigation } from './components/Navigation';
import { CatalogPage } from './pages/CatalogPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProductPage } from './pages/ProductPage';
import { NotFoundPage } from './pages/NotFoundPage';

const API_URL = 'https://dummyjson.com/products?limit=30';

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = (await response.json()) as ProductsApiResponse;
        setProducts(data.products.slice(0, 30));
      } catch {
        setError('Не удалось загрузить товары');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((prevIds) => {
      if (prevIds.includes(productId)) {
        return prevIds.filter((id) => id !== productId);
      }
      return [...prevIds, productId];
    });
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;