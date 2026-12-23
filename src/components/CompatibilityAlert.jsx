function CompatibilityAlert({ title, status, message }) {
    const styles = {
        compatible: { container: 'border-green-500/30 bg-green-500/10', icon: '✓', iconColor: 'text-green-400', title: 'text-green-400' },
        incompatible: { container: 'border-red-500/30 bg-red-500/10', icon: '✕', iconColor: 'text-red-400', title: 'text-red-400' },
        pending: { container: 'border-yellow-500/30 bg-yellow-500/10', icon: '!', iconColor: 'text-yellow-400', title: 'text-yellow-400' }
    }
    
    const style = styles[status]
    
    return (
        <div className={`rounded-xl border p-4 ${style.container}`}>
            <div className="flex items-start gap-3">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-950/40 text-sm font-bold ${style.iconColor}`}>{style.icon}</span>
                <div className="min-w-0 flex-1">
                    <h3 className={`break-words text-sm font-semibold ${style.title}`}>{title}</h3>
                    <p className="mt-1 break-words text-sm leading-relaxed text-slate-300">{message}</p>
                </div>
            </div>
        </div>
    )
}

export default CompatibilityAlert
