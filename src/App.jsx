import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header'
import CategoryCard from './components/CategoryCard'
import Summary from './components/Summary'
import CompatibilityAlert from './components/CompatibilityAlert'
import SavedConfigurations from './components/SavedConfigurations'
import ConfigurationComparison from './components/ConfigurationComparison'

import components from './data/components.json'

function App() {
  const categories = ['cpu', 'motherboard', 'ram', 'storage', 'gpu', 'psu', 'case']
  const [priceFilters, setPriceFilters] = useState({ cpu: 2500, motherboard: 2500, ram: 2500, storage: 2500, gpu: 2500, psu: 2500, case: 2500 })
  const [selectedComponents, setSelectedComponents] = useState({ cpu: null, motherboard: null, ram: null, storage: null, gpu: null, psu: null, case: null })
  const [savedConfigurations, setSavedConfigurations] = useState(() => {
    try {
      const storedConfigurations = localStorage.getItem('buildpc-configurations')
      return storedConfigurations ? JSON.parse(storedConfigurations) : []
    } catch (error) {
      console.error('Error al recuperar las configuraciones:', error)
      return []
    }
  })

  useEffect(() => { localStorage.setItem('buildpc-configurations', JSON.stringify(savedConfigurations)) }, [savedConfigurations])

  const handleSelect = (category, product) => { setSelectedComponents((previous) => ({ ...previous, [category]: product })) }
  const handleSaveConfiguration = (name) => {
    if (savedConfigurations.length >= 3) return
    const newConfiguration = { id: Date.now(), name, components: { ...selectedComponents } }
    setSavedConfigurations((previous) => [...previous, newConfiguration])
  }

  const handleLoadConfiguration = (configuration) => setSelectedComponents(configuration.components)
  const handleDeleteConfiguration = (id) => setSavedConfigurations((previous) => previous.filter((configuration) => configuration.id !== id))
  const handleReset = () => setSelectedComponents({ cpu: null, motherboard: null, ram: null, storage: null, gpu: null, psu: null, case: null })
  const handlePriceFilterChange = (category, maxPrice) => setPriceFilters((previous) => ({ ...previous, [category]: maxPrice }))
  const handleClearPriceFilter = (category) => setPriceFilters((previous) => ({ ...previous, [category]: 2500 }))
  
  const budget = useMemo(() => { const subtotal = Object.values(selectedComponents).reduce((total, product) => total + (product ? product.price : 0), 0)
    const iva = Math.round(subtotal * 0.21 * 100) / 100
    const total = subtotal + iva
    return { subtotal, iva, total }
  }, [selectedComponents])

  // Comprobar compatibilidad
  const compatibility = useMemo(() => {
    const { cpu, motherboard, gpu, psu } = selectedComponents

    // Comprobar socket
    let socketStatus = 'pending'
    let socketMessage = 'Selecciona un procesador y una placa base para comprobar su compatibilidad.'

    if (cpu && motherboard) {
      if (cpu.socket === motherboard.socket) {
        socketStatus = 'compatible'
        socketMessage = `El socket ${cpu.socket} del procesador coincide con el de la placa base.`
      } else {
        socketStatus = 'incompatible'
        socketMessage = `El procesador utiliza socket ${cpu.socket} y la placa base utiliza ${motherboard.socket}.`
      }
    }

    // Estimar la potencia necesaria
    const basePower = 150
    const safetyMargin = 1.2
    const estimatedPower = Math.ceil(((cpu?.power || 0) + (gpu?.power || 0) + basePower) * safetyMargin)
    let powerStatus = 'pending'
    let powerMessage = 'Selecciona un procesador, una tarjeta gráfica y una fuente para comprobar la potencia.'

    if (cpu && gpu && psu) {
      if (psu.wattage >= estimatedPower) {
        powerStatus = 'compatible'
        powerMessage = `La fuente de ${psu.wattage} W es suficiente. Potencia estimada necesaria: ${estimatedPower} W.`
      } else {
        powerStatus = 'incompatible'
        powerMessage = `La fuente tiene ${psu.wattage} W, pero se estiman ${estimatedPower} W necesarios.`
      }
    }

    return { socketStatus, socketMessage, powerStatus, powerMessage, estimatedPower }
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
          {/* Categorías de componentes */}
          <div className="min-w-0 space-y-6">
            {categories.map((category) => (
              <CategoryCard key={category} category={category} products={components[category]} selectedProduct={selectedComponents[category]}
              onSelect={(product) => handleSelect(category, product)} maxPrice={priceFilters[category]} onMaxPriceChange={(maxPrice) => handlePriceFilterChange(category, maxPrice)}
              onClearFilter={() => handleClearPriceFilter(category)} />
            ))}
          </div>
          {/* Resumen y compatibilidad */}
          <div className="space-y-5 lg:sticky lg:top-6 lg:self-start">
            <Summary selectedComponents={selectedComponents} subtotal={budget.subtotal} iva={budget.iva} total={budget.total} onReset={handleReset} />
            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h2 className="mb-4 text-lg font-bold text-white">Compatibilidad</h2>
              <div className="space-y-3">
                <CompatibilityAlert title="Socket del procesador y placa base" status={compatibility.socketStatus} message={compatibility.socketMessage} />
                <CompatibilityAlert title="Potencia de la fuente" status={compatibility.powerStatus} message={compatibility.powerMessage} />
                <SavedConfigurations savedConfigurations={savedConfigurations} onSave={handleSaveConfiguration} onLoad={handleLoadConfiguration} onDelete={handleDeleteConfiguration} />
                <ConfigurationComparison savedConfigurations={savedConfigurations} />
              </div>
            </section>
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-800 px-5 py-6 text-center text-sm text-slate-500">BuildPC - Configurador de presupuesto de un PC</footer>
    </div>
  )
}

export default App
