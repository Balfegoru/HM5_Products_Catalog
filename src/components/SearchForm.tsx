import type { FormEvent } from 'react';

interface SearchFormProps {
    query: string;
    errorMessage: string;
    onQueryChange: (value: string) => void;
    onSubmitSearch: (trimmedQuery: string) => void;
}

export function SearchForm({
    query,
    errorMessage,
    onQueryChange,
    onSubmitSearch,
}: SearchFormProps) {
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmed = query.trim();

        if (trimmed.length === 0) {
            onSubmitSearch('');
            return;
        }

        if (trimmed.length < 2) {
            onSubmitSearch(trimmed);
            return;
        }

        onSubmitSearch(trimmed);
    }

    return (
        <form onSubmit={handleSubmit} className="mb-6 w-full" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="text"
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="Поиск по названию товара..."
                    aria-label="Поиск по названию товара"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none"
                />
                <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-slate-900 px-5 py-2 font-medium text-white hover:bg-slate-800"
                >
                    Найти
                </button>
            </div>
            {errorMessage ? (
                <p role="alert" className="mt-2 text-sm text-red-600">
                    {errorMessage}
                </p>
            ) : null}
        </form>
    );
}