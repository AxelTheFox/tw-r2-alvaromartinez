function Header() {
    return (
        <header className="border-b border-slate-800 bg-slate-950">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white sm:h-11 sm:w-11 sm:text-xl">PC</div>
                    <div className="min-w-0">
                        <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">Build<span className="text-blue-500">PC</span></h1>
                        <p className="text-xs text-slate-400">Configura tu ordenador ideal</p>
                    </div>
                </div>
                <div className="hidden shrink-0 items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    Configurador online</div>
                </div>
        </header>
    )
}

export default Header
