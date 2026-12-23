import { useState, useMemo } from 'react'
import Header from './components/Header'
import CategoryCard from './components/CategoryCard'
import Summary from './components/Summary'
import components from './data/components.json'

function App() {
  const categories = ['cpu', 'motherboard', 'ram', 'storage', 'gpu', 'psu', 'case']
  const [selectedComponents, setSelectedComponents] = useState({ cpu: null, motherboard: null, ram: null, storage: null, gpu: null, psu: null, case: null })
  const handleSelect = (category, product) => { setSelectedComponents((previous) => ({ ...previous, [category]: product })) }

  const budget = useMemo(() => {
    const subtotal = Object.values(selectedComponents).reduce((total, product) => total + (product ? product.price : 0), 0)
    const iva = Math.round(subtotal * 0.21 * 100) / 100
    const total = subtotal + iva
    return { subtotal, iva, total }
  }, [selectedComponents])

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-500">Personaliza tu equipo</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Configura tu PC</h2>
          <p className="mt-3 max-w-2xl text-slate-400">Selecciona los componentes que mejor se adapten a tus necesidades y crea tu ordenador ideal.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-6">{categories.map((category) => (
              <CategoryCard key={category} category={category} products={components[category]}
              selectedProduct={selectedComponents[category]} onSelect={(product) => handleSelect(category, product)} />
          ))}
          </div>
          <div>
            <Summary selectedComponents={selectedComponents} subtotal={budget.subtotal} iva={budget.iva} total={budget.total} />
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-800 px-5 py-6 text-center text-sm text-slate-500">BuildPC - Configurador de presupuesto de un PC</footer>
    </div>
  )
}

export default App
