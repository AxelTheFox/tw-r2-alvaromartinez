function ProductCard({ product, selected, onSelect }) {
    return (
        <article className={`flex min-w-0 flex-col justify-between rounded-xl border p-4 transition duration-200 ${
        selected ? 'border-blue-500 bg-blue-950/30' : 'border-slate-800 bg-slate-900 hover:border-slate-600' }`}>
            <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="max-w-full break-words rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-400">{product.brand}</span>{
                    selected ? (<span className="shrink-0 rounded-full bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-400">Seleccionado</span>) : (
                    <span className="shrink-0 text-xs text-slate-500">#{product.id}</span>
                    )}
                </div>
                <h3 className="mb-2 break-words font-semibold text-white">{product.name}</h3>
                <div className="space-y-1">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <p key={key} className="break-words text-sm text-slate-400"><span className="capitalize text-slate-500">{key}:</span>{' '}{value}</p>
                    ))}
                </div>
            </div>
            <div className="mt-5 border-t border-slate-800 pt-4">
                <p className="text-lg font-bold text-blue-400 sm:text-xl">{product.price.toFixed(2)} €</p>
                <button type="button" onClick={() => onSelect(product)} className={`mt-3 min-h-11 w-full rounded-lg px-3 py-2 text-sm font-semibold transition ${
                selected ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white'
                }`}> {selected ? 'Componente seleccionado' : 'Seleccionar componente'}</button>
            </div>
        </article>
    )
}

export default ProductCard

