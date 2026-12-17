interface RequestStateProps {
    isLoading: boolean;
    error: string | null;
}

export function RequestState({ isLoading, error }: RequestStateProps) {
    if (isLoading) {
        return (
            <p className="py-8 text-center text-slate-700">
                Загрузка товаров…
            </p>
        );
    }

    if (error) {
        return (
            <p role="alert" className="py-8 text-center text-red-600">
                {error}
            </p>
        );
    }

    return null;
}