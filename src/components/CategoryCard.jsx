import ProductCard from './ProductCard'
import PriceFilter from './PriceFilter'

const categoryNames = {
    cpu: 'Procesadores', motherboard: 'Placas base', ram: 'Memoria RAM', storage: 'Almacenamiento', gpu: 'Tarjetas gráficas', psu: 'Fuentes de alimentación', case: 'Cajas'
}

const categoryIcons = { cpu: '⚡', motherboard: '🔧', ram: '💾', storage: '🗄️', gpu: '🎮', psu: '🔋', case: '🖥️' }

function CategoryCard({ category, products, selectedProduct, onSelect, maxPrice, onMaxPriceChange, onClearFilter }) {
    const filteredProducts = products.filter((product) => product.price <= maxPrice)
    return (
        <section className="mb-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="text-2xl">{categoryIcons[category]}</span>
                    <div>
                        <h2 className="text-lg font-bold text-white sm:text-xl">{categoryNames[category]}</h2>
                        <p className="text-sm text-slate-500">{filteredProducts.length} componentes disponibles</p>
                    </div>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${selectedProduct ? 'bg-green-500/10 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
                    {selectedProduct ? '1 seleccionado' : 'Pendiente de selección'}
                </span>
            </div>
            <PriceFilter maxPrice={maxPrice} onMaxPriceChange={onMaxPriceChange} onClear={onClearFilter} />
            {filteredProducts.length > 0 ? (
                <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((product) => (<ProductCard key={product.id} product={product} selected={selectedProduct?.id === product.id} onSelect={onSelect} />))}
                </div>
            ) : (
                <p className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-sm text-slate-500">No hay componentes dentro de este límite de precio.</p>
            )}
        </section>
    )
}

export default CategoryCard
