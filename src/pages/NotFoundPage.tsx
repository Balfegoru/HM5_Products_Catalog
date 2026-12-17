import { Link } from 'react-router-dom';

export function NotFoundPage() {
    return (
        <section className="py-8">
            <h1 className="text-2xl font-bold text-slate-900">Маршрут не найден</h1>
            <p className="mt-2 text-slate-700">
                Запрошенная страница не существует.
            </p>
            <p className="mt-4">
                <Link
                    to="/"
                    className="text-base font-medium text-slate-800 underline hover:text-slate-950"
                >
                    Перейти в каталог
                </Link>
            </p>
        </section>
    );
}