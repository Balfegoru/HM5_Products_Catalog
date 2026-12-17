import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
    product: Product;
    isFavorite: boolean;
    onToggleFavorite: (productId: number) => void;
}

export function ProductCard({
    product,
    isFavorite,
    onToggleFavorite,
}: ProductCardProps) {
    return (
        <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {product.category}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-900">
                    <Link
                        to={`/products/${product.id}`}
                        className="hover:underline"
                    >
                        {product.title}
                    </Link>
                </h2>
                <p className="mt-2 text-base font-medium text-slate-800">
                    {product.price}
                </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <Link
                    to={`/products/${product.id}`}
                    className="text-sm font-medium text-slate-700 hover:text-slate-950 hover:underline"
                >
                    Подробнее
                </Link>
                <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    className={
                        isFavorite
                            ? 'rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-rose-700'
                            : 'rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-100'
                    }
                >
                    {isFavorite ? 'Убрать из избранного' : 'В избранное'}
                </button>
            </div>
        </article>
    );
}