import type { Product } from '../types';
import { ProductList } from '../components/ProductList';

interface FavoritesPageProps {
    products: Product[];
    favoriteIds: number[];
    onToggleFavorite: (productId: number) => void;
}

export function FavoritesPage({
    products,
    favoriteIds,
    onToggleFavorite,
}: FavoritesPageProps) {
    const favoriteProducts = products.filter((product) =>
        favoriteIds.includes(product.id),
    );

    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold text-slate-900">Избранное</h1>

            {favoriteProducts.length === 0 ? (
                <p className="py-8 text-center text-slate-700">
                    В избранном пока ничего нет
                </p>
            ) : (
                <ProductList
                    products={favoriteProducts}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={onToggleFavorite}
                />
            )}
        </section>
    );
}