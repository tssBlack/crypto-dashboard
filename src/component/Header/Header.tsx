function Header() {
  return (
    <header className="flex flex-col gap-4">
        <div className="bg-clip-text bg-[#00bfff] animate-glow">
            <h1 className="text-6xl text-transparent font-bold text-center">Ctypto Dashboard</h1>
        </div>
        <p className="text-[#94a3b8] text-center">Track your cryptocurrency portfolio in real-time</p>
    </header>
  )
}

export default Header;
