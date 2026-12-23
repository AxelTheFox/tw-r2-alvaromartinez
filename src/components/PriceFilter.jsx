function PriceFilter({ maxPrice, onMaxPriceChange, onClear }) {
    return (
        <div className="mb-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-slate-300">Filtrar por precio máximo</label>
                <button type="button" onClick={onClear} className="shrink-0 rounded px-2 py-1 text-xs font-medium text-blue-400 transition hover:text-blue-300">Quitar filtro</button>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input type="range" min="0" max="2500" step="50" value={maxPrice} onChange={(event) => onMaxPriceChange(Number(event.target.value))}
                className="w-full cursor-pointer accent-blue-500" />
                <span className="min-w-24 shrink-0 rounded-lg bg-slate-800 px-3 py-2 text-center text-sm font-bold text-blue-400">
                {maxPrice === 2500 ? 'Sin límite' : `${maxPrice} €`}</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">Se mostrarán los componentes cuyo precio sea igual o inferior al límite.</p>
        </div>
    )
}

export default PriceFilter
