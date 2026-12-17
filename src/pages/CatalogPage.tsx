import { useState } from 'react';
import type { Product } from '../types';
import { SearchForm } from '../components/SearchForm';
import { ProductList } from '../components/ProductList';
import { RequestState } from '../components/RequestState';

interface CatalogPageProps {
    products: Product[];
    isLoading: boolean;
    error: string | null;
    favoriteIds: number[];
    onToggleFavorite: (productId: number) => void;
}

export function CatalogPage({
    products,
    isLoading,
    error,
    favoriteIds,
    onToggleFavorite,
}: CatalogPageProps) {
    const [query, setQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [formError, setFormError] = useState('');

    function handleQueryChange(value: string) {
        setQuery(value);
    }

    function handleSubmitSearch(trimmedQuery: string) {
        if (trimmedQuery.length === 0) {
            setFormError('Введите название товара');
            return;
        }

        if (trimmedQuery.length < 2) {
            setFormError('Введите минимум 2 символа');
            return;
        }

        setFormError('');
        setSubmittedQuery(trimmedQuery);
    }

    const normalizedQuery = submittedQuery.toLowerCase();
    const filteredProducts =
        submittedQuery.length >= 2
            ? products.filter((product) =>
                product.title.toLowerCase().includes(normalizedQuery),
            )
            : products;

    const showEmptySearch =
        !isLoading && !error && submittedQuery.length >= 2 && filteredProducts.length === 0;

    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold text-slate-900">
                Каталог товаров
            </h1>

            <SearchForm
                query={query}
                errorMessage={formError}
                onQueryChange={handleQueryChange}
                onSubmitSearch={handleSubmitSearch}
            />

            <RequestState isLoading={isLoading} error={error} />

            {showEmptySearch ? (
                <p className="py-8 text-center text-slate-700">Ничего не найдено</p>
            ) : null}

            {!isLoading && !error && filteredProducts.length > 0 ? (
                <ProductList
                    products={filteredProducts}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={onToggleFavorite}
                />
            ) : null}
        </section>
    );
}