const categoryNames = {
    cpu: 'Procesador', motherboard: 'Placa base', ram: 'Memoria RAM', storage: 'Almacenamiento', gpu: 'Tarjeta gráfica', psu: 'Fuente de alimentación', case: 'Caja'
}

function Summary({ selectedComponents, subtotal, iva, total, onReset }) {
    const selectedCount = Object.values(selectedComponents).filter((product) => product !== null).length
    return (
        <aside className="h-fit rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-5">
                <h2 className="text-xl font-bold text-white">Tu presupuesto</h2>
                <p className="mt-1 text-sm text-slate-400">{selectedCount} de 7 componentes seleccionados</p>
            </div>
            <div className="space-y-4">
                {Object.entries(selectedComponents).map(([category, product]) => (
                    <div key={category} className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-500">{categoryNames[category]}</p>
                            <p className="mt-1 break-words text-sm text-slate-300">{product ? product.name : 'Sin seleccionar'}</p>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-white">{product ? `${product.price.toFixed(2)} €` : '--'}</span>
                    </div>
                ))}
            </div>
            <div className="mt-6 space-y-3">
                <div className="flex justify-between gap-3 text-sm">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="font-medium text-white">{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">IVA (21 %)</span>
                    <span className="font-medium text-white">{iva.toFixed(2)} €</span>
                </div>
                <div className="border-t border-slate-700 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total con IVA</p>
                    <p className="mt-2 break-words text-2xl font-bold text-blue-400 sm:text-3xl">{total.toFixed(2)} €</p>
                </div>
                <button type="button" onClick={onReset}
                className="mt-4 min-h-11 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-400 transition hover:border-red-500
                hover:text-red-400 sm:px-4">
                Restablecer configuración</button>
            </div>
            <p className="mt-5 text-xs text-slate-500">Precios orientativos. IVA incluido en el total.</p>
        </aside>
    )
}

export default Summary
