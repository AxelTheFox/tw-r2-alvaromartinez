import { useMemo, useState } from 'react'

const categoryNames = { cpu: 'Procesador', motherboard: 'Placa base', ram: 'Memoria RAM', storage: 'Almacenamiento',
gpu: 'Tarjeta gráfica', psu: 'Fuente de alimentación', case: 'Caja' }

function ConfigurationComparison({ savedConfigurations }) {
    const [firstId, setFirstId] = useState('')
    const [secondId, setSecondId] = useState('')
    const firstConfiguration = savedConfigurations.find((configuration) => String(configuration.id) === firstId)
    const secondConfiguration = savedConfigurations.find((configuration) => String(configuration.id) === secondId)
    const calculateTotal = (configuration) => {
        if (!configuration) return 0
        const subtotal = Object.values(configuration.components).filter(Boolean).reduce((sum, product) => sum + product.price, 0)
        return subtotal * 1.21
    }

    const comparison = useMemo(() => {
        const firstTotal = calculateTotal(firstConfiguration)
        const secondTotal = calculateTotal(secondConfiguration)
        return { firstTotal, secondTotal, difference: Math.abs(firstTotal - secondTotal) }
    }, [firstConfiguration, secondConfiguration])

    const formatPrice = (price) => `${price.toFixed(2)} €`
    return (
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-5">
                <h2 className="text-lg font-bold text-white">Comparador de configuraciones</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">Selecciona dos presupuestos guardados para comparar sus componentes y precios.</p>
            </div>
            {savedConfigurations.length < 2 ? (
                <p className="rounded-lg border border-dashed border-slate-700 p-4 text-center text-sm text-slate-500">
                    Necesitas guardar al menos dos configuraciones para utilizar el comparador.
                </p>) : (
                    <>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-300">Primera configuración</label>
                                <select value={firstId} onChange={(event) => setFirstId(event.target.value)}
                                className="min-h-11 w-full min-w-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500">
                                    <option value="">Seleccionar configuración</option>
                                    {savedConfigurations.map((configuration) => (<option key={configuration.id} value={String(configuration.id)}>{configuration.name}</option>))}
                                </select>
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-300">Segunda configuración</label>
                                <select value={secondId} onChange={(event) => setSecondId(event.target.value)}
                                className="min-h-11 w-full min-w-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500">
                                    <option value="">Seleccionar configuración</option>
                                    {savedConfigurations.map((configuration) => (<option key={configuration.id} value={String(configuration.id)}>{configuration.name}</option>))}
                                </select>
                            </div>
                        </div>
                        {firstConfiguration && secondConfiguration && (
                            <>
                                {firstId === secondId ? (<p className="mt-5 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-400">
                                Selecciona dos configuraciones diferentes para compararlas.</p>) : (
                                    <>
                                        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                                            <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
                                                <p className="break-words text-sm text-slate-400">{firstConfiguration.name}</p>
                                                <p className="mt-1 break-words text-xl font-bold text-white sm:text-2xl">{formatPrice(comparison.firstTotal)}</p>
                                            </div>
                                            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4">
                                                <p className="break-words text-sm text-slate-400">{secondConfiguration.name}</p>
                                                <p className="mt-1 text-2xl font-bold text-white">{formatPrice(comparison.secondTotal)}</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 rounded-lg bg-slate-950 p-4 text-center">
                                            <p className="text-sm text-slate-400">Diferencia de precio</p>
                                            <p className="mt-1 text-xl font-bold text-blue-400">{formatPrice(comparison.difference)}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-slate-400">{comparison.firstTotal < comparison.secondTotal
                                            ? `${firstConfiguration.name} es más económica.` : comparison.secondTotal < comparison.firstTotal
                                            ? `${secondConfiguration.name} es más económica.` : 'Ambas configuraciones tienen el mismo precio.'}</p>
                                        </div>
                                        <div className="mt-6 overflow-x-auto">
                                            <table className="w-full min-w-[520px] text-left text-sm">
                                                <thead>
                                                    <tr className="border-b border-slate-700 text-slate-400">
                                                        <th className="p-3">Componente</th><th className="p-3">Primera</th><th className="p-3">Segunda</th>
                                                    </tr>
                                                </thead>
                                                <tbody>{Object.entries(categoryNames).map(([key, label]) => {
                                                    const firstProduct = firstConfiguration.components[key]
                                                    const secondProduct = secondConfiguration.components[key]
                                                    return (
                                                        <tr key={key} className="border-b border-slate-800">
                                                            <td className="p-3 font-medium text-slate-300">{label}</td>
                                                            <td className="p-3 text-slate-400">{firstProduct?.name || 'Sin seleccionar'}</td>
                                                            <td className="p-3 text-slate-400">{secondProduct?.name || 'Sin seleccionar'}</td>
                                                        </tr>
                                                    )
                                                })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </>
                )}
        </section>
    )
}

export default ConfigurationComparison
