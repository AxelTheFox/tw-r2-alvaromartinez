import ProductCard from './ProductCard'

const categoryNames = {
    cpu: 'Procesadores', motherboard: 'Placas base', ram: 'Memoria RAM', storage: 'Almacenamiento', gpu: 'Tarjetas gráficas', psu: 'Fuentes de alimentación', case: 'Cajas'
}

const categoryIcons = {
    cpu: '⚡', motherboard: '🔧', ram: '💾', storage: '🗄️', gpu: '🎮', psu: '🔋', case: '🖥️'
}

function CategoryCard({ category, products }) {
    return (
        <section className="mb-10">
            <div className="mb-4 flex items-center gap-3">
                <span className="text-2xl">{categoryIcons[category]}</span>
                <div>
                    <h2 className="text-xl font-bold text-white">{categoryNames[category]}</h2>
                    <p className="text-sm text-slate-500">{products.length} componentes disponibles</p>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">{products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        </section>
    )
}

export default CategoryCard
