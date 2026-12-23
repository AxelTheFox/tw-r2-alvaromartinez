function ProductCard({ product }) {
    return (
        <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-blue-500">
            <div>
                <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-400">{product.brand}</span>
                    <span className="text-xs text-slate-500">#{product.id}</span>
                </div>
                <h3 className="mb-2 font-semibold text-white">{product.name}</h3>
                <div className="space-y-1">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <p key={key} className="text-sm text-slate-400"><span className="capitalize text-slate-500">{key}:</span> {value}</p>
                    ))}
                </div>
            </div>
            <div className="mt-5 border-t border-slate-800 pt-4">
                <p className="text-xl font-bold text-blue-400">{product.price.toFixed(2)} €</p>
                <button type="button" className="mt-3 w-full rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-blue-600 hover:text-white">
                    Seleccionar componente
                </button>
            </div>
        </article>
    )
}

export default ProductCard