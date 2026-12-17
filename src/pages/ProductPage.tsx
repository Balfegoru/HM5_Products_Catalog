import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import { RequestState } from '../components/RequestState';

interface ProductPageProps {
    products: Product[];
    isLoading: boolean;
    error: string | null;
    favoriteIds: number[];
    onToggleFavorite: (productId: number) => void;
}

export function ProductPage({
    products,
    isLoading,
    error,
    favoriteIds,
    onToggleFavorite,
}: ProductPageProps) {
    const { id } = useParams();
    const numericId = Number(id);
    const product =
        id !== undefined && Number.isInteger(numericId)
            ? products.find((item) => item.id === numericId)
            : undefined;

    if (isLoading || error) {
        return (
            <section>
                <RequestState isLoading={isLoading} error={error} />
            </section>
        );
    }

    if (!product) {
        return (
            <section className="py-8">
                <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
                <p className="mt-4">
                    <Link
                        to="/"
                        className="text-base font-medium text-slate-800 underline hover:text-slate-950"
                    >
                        Вернуться в каталог
                    </Link>
                </p>
            </section>
        );
    }

    const isFavorite = favoriteIds.includes(product.id);

    return (
        <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {product.category}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
                {product.title}
            </h1>
            <p className="mt-3 text-xl font-semibold text-slate-800">
                {product.price}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
                <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    className={
                        isFavorite
                            ? 'rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700'
                            : 'rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100'
                    }
                >
                    {isFavorite ? 'Убрать из избранного' : 'В избранное'}
                </button>

                <Link
                    to="/"
                    className="text-sm font-medium text-slate-700 hover:text-slate-950 hover:underline"
                >
                    Назад в каталог
                </Link>
            </div>
        </section>
    );
}