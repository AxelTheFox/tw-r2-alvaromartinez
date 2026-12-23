function Header() {
    return (
        <header className="border-b border-slate-800 bg-slate-950">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">PC</div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-white">Build<span className="text-blue-500">PC</span></h1>
                        <p className="text-xs text-slate-400">Configura tu ordenador ideal</p>
                    </div>
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>Configurador online
                </div>
            </div>
        </header>
    )
}

export default Header