import { useState } from 'react'

function SavedConfigurations({ savedConfigurations, onSave, onLoad, onDelete }) {
    const [name, setName] = useState('')
    const handleSubmit = (event) => {
        event.preventDefault()
        const trimmedName = name.trim()
        
        if (!trimmedName) return
        if (savedConfigurations.length >= 3) return
        onSave(trimmedName)
        setName('')
    }
    
    return (
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-white">Mis configuraciones</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">Guarda hasta 3 presupuestos para recuperarlos más adelante.</p>
            </div>
            <form onSubmit={handleSubmit} className="mb-5 flex flex-col gap-3 sm:flex-row">
                <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Nombre de la configuración" maxLength={35}
                disabled={savedConfigurations.length >= 3}
                className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500
                focus:border-blue-500 disabled:opacity-50" />
                <button type="submit" disabled={!name.trim() || savedConfigurations.length >= 3}
                className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed">
                Guardar</button>
            </form>
        <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-slate-400">Configuraciones guardadas</span>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{savedConfigurations.length}/3</span>
        </div>
        {savedConfigurations.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-700 p-4 text-center text-sm text-slate-500">Todavía no has guardado ninguna configuración.</p>) 
            : (<div className="space-y-3">
                {savedConfigurations.map((configuration) => (
                    <div key={configuration.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            <h3 className="break-words font-semibold text-white">{configuration.name}</h3>
                            <p className="mt-1 text-xs text-slate-500">Configuración guardada</p>
                        </div>
                        <div className="flex w-full gap-2 sm:w-auto">
                            <button type="button" onClick={() => onLoad(configuration)}
                            className=" min-h-10 flex-1 rounded-lg bg-blue-600/20 px-3 py-2 text-xs font-semibold text-blue-400 transition hover:bg-blue-600 hover:text-white
                            sm:flex-none">Cargar</button>
                            <button type="button" onClick={() => onDelete(configuration.id)}
                            className="min-h-10 flex-1 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500 hover:text-white sm:flex-none">
                            Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>
        )}
        </section>
    )
}

export default SavedConfigurations